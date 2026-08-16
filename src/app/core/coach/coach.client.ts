import { inject, Service } from '@angular/core';

import type { ChatMessage, CoachIntent } from '../../models/chat';
import { Auth } from '../auth/auth.service';

/** Everything the coach needs to know about where the user currently is. */
export interface CoachContext {
  readonly streak: number;
  readonly completedCount: number;
  readonly totalCount: number;
  readonly currentItem: { number: number; track: string; title: string } | null;
  readonly recentlyCompleted: readonly string[];
  /** Set when the user arrived from the Completed page's "Send to coach". */
  readonly focusItem?: { number: number; track: string; title: string };
  readonly intent?: CoachIntent;
}

export interface CoachRequest {
  readonly messages: readonly Pick<ChatMessage, 'role' | 'content'>[];
  readonly context: CoachContext;
}

/** One event on the wire from /api/coach. */
type CoachEvent =
  | { type: 'delta'; text: string }
  | { type: 'error'; message: string }
  | { type: 'done' };

export class CoachError extends Error {}

/**
 * Talks to the /api/coach serverless function over SSE.
 *
 * The Anthropic key never reaches the browser — this only ever calls our own
 * origin, and the function attaches the key server-side.
 */
@Service()
export class CoachClient {
  private readonly auth = inject(Auth);

  /** Yields text deltas as they arrive. Throws CoachError on failure. */
  async *stream(request: CoachRequest, signal?: AbortSignal): AsyncGenerator<string> {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };

    // The function rejects anonymous callers, so the Anthropic budget is not
    // exposed to anyone who finds the URL.
    const token = await this.auth.accessToken();
    if (token) headers['Authorization'] = `Bearer ${token}`;

    let response: Response;
    try {
      response = await fetch('/api/coach', {
        method: 'POST',
        headers,
        body: JSON.stringify(request),
        signal,
      });
    } catch (cause) {
      throw new CoachError('Could not reach the coach. Check your connection and try again.', {
        cause,
      });
    }

    if (!response.ok || !response.body) {
      throw new CoachError(await describeFailure(response));
    }

    const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
    let buffer = '';

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += value;

        // SSE frames are separated by a blank line.
        let split = buffer.indexOf('\n\n');
        while (split !== -1) {
          const frame = buffer.slice(0, split);
          buffer = buffer.slice(split + 2);

          const event = parseFrame(frame);
          if (event?.type === 'delta') yield event.text;
          else if (event?.type === 'error') throw new CoachError(event.message);
          else if (event?.type === 'done') return;

          split = buffer.indexOf('\n\n');
        }
      }
    } finally {
      reader.cancel().catch(() => undefined);
    }
  }
}

function parseFrame(frame: string): CoachEvent | null {
  const data = frame
    .split('\n')
    .filter((line) => line.startsWith('data:'))
    .map((line) => line.slice(5).trim())
    .join('');

  if (!data) return null;
  try {
    return JSON.parse(data) as CoachEvent;
  } catch {
    return null;
  }
}

async function describeFailure(response: Response): Promise<string> {
  if (response.status === 401) {
    return 'Your session expired. Sign in again to keep chatting.';
  }
  if (response.status === 404) {
    return 'The coach endpoint is not deployed yet. Run the app through `vercel dev` to enable it.';
  }
  if (response.status === 429) {
    return 'Rate limited by the API. Give it a minute and try again.';
  }

  const detail = await response.text().catch(() => '');
  return detail.trim() || `The coach failed with status ${response.status}.`;
}
