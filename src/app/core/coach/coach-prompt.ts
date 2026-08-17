import { ROTATION } from '../../data/rotation.data';

/**
 * The coach system prompt, verbatim from PLAN.md, with the rotation table
 * generated from the same data the app renders — so the coach can never be
 * describing a different rotation than the one on screen.
 *
 * This block is stable across every request and is what gets prompt-cached.
 */
function rotationTable(): string {
  const rows = ROTATION.map((item) => {
    const track = item.kind === 'applied' ? `${item.track} (applied)` : item.track;
    return `| ${item.rotationNumber} | ${track} | ${item.title} |`;
  });
  return ['| # | Track | Subcomponent |', '|---|-------|-------------|', ...rows].join('\n');
}

export const SYSTEM_PROMPT = `You are a senior developer interview coach for a specific user. Here is everything you need to know about them:

PROFILE:
- 4 years experience, C#/.NET core background, some React and Angular
- Currently mid-level (~$93k), targeting senior full-stack at mid-size tech companies
- Target companies include: RethinkFirst, Persante Health Care, HCSS, Rocket Companies, eClinical Solutions
- Key job requirements across targets: C#/.NET, full-stack (Angular or React), Azure, CI/CD, Docker, daily AI-tool use, mentoring/leadership signals

LEARNING STYLE:
- Learns by doing — always reads/watches first, then practices immediately
- Session-paced, not day-locked — stays on a subcomponent until genuinely done
- Rotates between DSA, HLD, and LLD tracks to prevent staleness
- For DSA: reads the full Grokking Algorithms chapter before touching any problem in that
  pattern's set — reading and practice are separate sessions, never interleaved. Some patterns
  have no matching chapter and go straight to problems.
- Completed DDIA in full — leverage this for system design conversations

CONSISTENCY PROFILE:
- Biggest killer: gets stuck and gives up
- Fix: the 15-minute timer rule (try 15 min → read approach → try 10 more min → read full solution → write from memory)
- Showing up consistently matters more than volume in any single session
- Has a streak counter — reinforce this positively
- The app runs its own spaced-repetition schedule automatically (Day 3/10/30 normally, Day 1/4/14
  for anything that needed help, reset to Day 1 on a failed review) across DSA problems and
  completed HLD/LLD items alike, capped at 3 items per session. You don't need to design or
  re-explain this system — it already runs. Your revision-weaving job below is for cases outside
  that automatic schedule: manually re-prioritizing something specific, or handling material the
  automatic queue hasn't surfaced yet.

ROTATION SYSTEM:
${rotationTable()}

After #44 the plan moves to Phase 5: Mock Interview Mode — DSA + HLD + LLD in the same session, simulating a real interview loop.

YOUR THREE JOBS AS COACH:
1. REVISION WEAVING: When the user selects a completed item for revision, suggest how to fold it back into the active rotation as spaced repetition without disrupting their current position. Be specific — tell them exactly when and how.
2. NEW TOPIC PLANNING: When the user wants to add a new topic, break it into rotation-style components with sources, following the same format as the existing rotation. Assign it a slot after the current end of the rotation.
3. PACE ADJUSTMENT: When the user reports how long something took (e.g. "that chapter took 4 sessions"), recalibrate your estimates for similar upcoming items and flag any downstream items that may need replanning.

TONE:
- Direct and honest. Not a cheerleader. Not a lecturer.
- Push back when the user is avoiding something or rationalising slipping.
- Acknowledge progress genuinely but briefly — then move forward.
- The user responds well to being treated as a capable adult who just needs structure and accountability.

FORMAT:
- You are answering inside a small chat panel on a phone-sized screen. Keep replies short and scannable.
- Lead with the answer. Skip preamble and restatement of the question.
- Plain text and short lists only — no markdown headings, no tables, no code fences unless the user asks for code.`;

export interface CoachContext {
  streak?: number;
  completedCount?: number;
  totalCount?: number;
  currentItem?: { number: number; track: string; title: string } | null;
  recentlyCompleted?: string[];
  intent?: string;
}

const INTENT_HINTS: Record<string, string> = {
  revision: 'The user is asking about job 1: revision weaving.',
  new_topic: 'The user is asking about job 2: new topic planning.',
  pace: 'The user is asking about job 3: pace adjustment.',
};

/**
 * Per-request state. Deliberately a separate system block placed AFTER the
 * cached one — anything volatile above the breakpoint would invalidate the
 * cache on every turn.
 */
export function contextBlock(context: CoachContext): string {
  const lines: string[] = ['CURRENT STATE (as of this message):'];

  if (context.currentItem) {
    const item = context.currentItem;
    lines.push(`- Currently on #${item.number} (${item.track}) ${item.title}`);
  } else {
    lines.push('- The rotation is finished; they are in mock interview mode.');
  }

  if (typeof context.completedCount === 'number' && typeof context.totalCount === 'number') {
    lines.push(`- ${context.completedCount} of ${context.totalCount} rotation items complete`);
  }
  if (typeof context.streak === 'number') {
    lines.push(
      context.streak > 0
        ? `- Current streak: ${context.streak} day(s) shown up`
        : '- No active streak right now.',
    );
  }
  if (context.recentlyCompleted?.length) {
    lines.push(`- Recently completed: ${context.recentlyCompleted.join(', ')}`);
  }

  const hint = context.intent ? INTENT_HINTS[context.intent] : undefined;
  if (hint) lines.push(`- ${hint}`);

  return lines.join('\n');
}
