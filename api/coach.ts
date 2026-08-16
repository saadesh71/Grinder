import Anthropic from '@anthropic-ai/sdk';
import { createClient } from '@supabase/supabase-js';
import type { VercelRequest, VercelResponse } from '@vercel/node';

import { contextBlock, SYSTEM_PROMPT, type CoachContext } from './_prompt';

/**
 * POST /api/coach — streams a coaching reply as Server-Sent Events.
 *
 * The Anthropic key lives only here. The endpoint refuses anonymous callers,
 * because a public URL that spends money is a public URL that will be spent.
 */

const MODEL = 'claude-opus-5';
const MAX_TOKENS = 16_000;
const MAX_MESSAGES = 40;
const MAX_CHARS = 8_000;

/** Enables server-side refusal fallbacks. */
const FALLBACK_BETA = 'server-side-fallback-2026-07-01' as const;

interface IncomingMessage {
  role: 'user' | 'assistant';
  content: string;
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const apiKey = process.env['ANTHROPIC_API_KEY'];
  if (!apiKey) {
    res.status(500).json({ error: 'ANTHROPIC_API_KEY is not set on the server.' });
    return;
  }

  const authError = await rejectIfUnauthenticated(req);
  if (authError) {
    res.status(401).json({ error: authError });
    return;
  }

  const body = (typeof req.body === 'string' ? safeParse(req.body) : req.body) as
    | { messages?: unknown; context?: unknown }
    | undefined;

  const messages = normaliseMessages(body?.messages);
  if (messages.length === 0) {
    res.status(400).json({ error: 'No messages supplied.' });
    return;
  }

  const context = (body?.context ?? {}) as CoachContext;

  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  // Stops proxies buffering the stream into one lump at the end.
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders?.();

  const send = (payload: unknown): void => {
    res.write(`data: ${JSON.stringify(payload)}\n\n`);
  };

  const client = new Anthropic({ apiKey });

  const params = {
    model: MODEL,
    max_tokens: MAX_TOKENS,
    // Thinking is on by default on Opus 5, and max_tokens covers thinking plus
    // the reply. Low effort is the right lever for a short chat turn: it keeps
    // latency and cost down without the failure modes of disabling thinking.
    output_config: { effort: 'low' as const },
    system: [
      {
        type: 'text' as const,
        text: SYSTEM_PROMPT,
        // Stable across every turn and comfortably over Opus 5's 512-token
        // cache minimum, so every later turn reads it at ~0.1x input cost.
        cache_control: { type: 'ephemeral' as const },
      },
      // Volatile state goes AFTER the breakpoint, or it invalidates the cache.
      { type: 'text' as const, text: contextBlock(context) },
    ],
    messages,
  };

  let streamed = false;
  const onText = (text: string): void => {
    streamed = true;
    send({ type: 'delta', text });
  };

  try {
    // Refusal fallbacks are opt-in and cheap insurance. If the account cannot
    // use the beta the request 400s at finalMessage() (stream() itself returns
    // synchronously), so retry plainly — but only if nothing was streamed yet.
    let final: { stop_reason: string | null };
    try {
      const stream = client.beta.messages.stream({
        ...params,
        betas: [FALLBACK_BETA],
        fallbacks: 'default',
      });
      stream.on('text', onText);
      final = await stream.finalMessage();
    } catch (cause) {
      if (streamed || !isBetaUnavailable(cause)) throw cause;
      console.warn('[coach] refusal fallbacks unavailable, retrying without them');
      const stream = client.messages.stream(params);
      stream.on('text', onText);
      final = await stream.finalMessage();
    }

    // Check the stop reason before trusting the content.
    if (final.stop_reason === 'refusal') {
      send({ type: 'error', message: 'The model declined to answer that one. Try rephrasing.' });
    } else if (final.stop_reason === 'max_tokens') {
      send({ type: 'delta', text: '\n\n[cut off at the length limit]' });
    }

    send({ type: 'done' });
  } catch (cause) {
    console.error('[coach] stream failed', cause);
    send({ type: 'error', message: describe(cause) });
  } finally {
    res.end();
  }
}

/** A 400 that names the beta or the fallbacks parameter, rather than our input. */
function isBetaUnavailable(cause: unknown): boolean {
  if (!(cause instanceof Anthropic.APIError) || cause.status !== 400) return false;
  const message = cause.message.toLowerCase();
  return message.includes('fallback') || message.includes('beta');
}

/** Verifies the caller's Supabase access token. Returns an error string, or null. */
async function rejectIfUnauthenticated(req: VercelRequest): Promise<string | null> {
  const url = process.env['SUPABASE_URL'];
  const anonKey = process.env['SUPABASE_ANON_KEY'];

  // A local-only deployment has no auth to check. Anything reachable from the
  // internet must set these, or this endpoint is an open door to the API key.
  if (!url || !anonKey) return null;

  const header = req.headers.authorization;
  const token = header?.startsWith('Bearer ') ? header.slice(7).trim() : null;
  if (!token) return 'Not signed in.';

  const { data, error } = await createClient(url, anonKey).auth.getUser(token);
  if (error || !data.user) return 'Session expired or invalid.';
  return null;
}

function normaliseMessages(input: unknown): IncomingMessage[] {
  if (!Array.isArray(input)) return [];

  const cleaned = input
    .filter(
      (entry): entry is IncomingMessage =>
        !!entry &&
        typeof entry === 'object' &&
        ['user', 'assistant'].includes((entry as IncomingMessage).role) &&
        typeof (entry as IncomingMessage).content === 'string' &&
        (entry as IncomingMessage).content.trim().length > 0,
    )
    .map((entry) => ({ role: entry.role, content: entry.content.slice(0, MAX_CHARS) }))
    .slice(-MAX_MESSAGES);

  // The API requires the conversation to start on a user turn.
  const firstUser = cleaned.findIndex((entry) => entry.role === 'user');
  return firstUser === -1 ? [] : cleaned.slice(firstUser);
}

function safeParse(raw: string): unknown {
  try {
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
}

function describe(cause: unknown): string {
  if (cause instanceof Anthropic.APIError) {
    if (cause.status === 429) return 'Rate limited by the Anthropic API. Try again shortly.';
    if (cause.status === 401) return "The server's Anthropic key was rejected.";
    if (cause.status && cause.status >= 500) return 'Anthropic is having trouble. Try again.';
    return cause.message;
  }
  return 'The coach failed unexpectedly. Check the function logs.';
}
