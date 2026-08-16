/**
 * The coach prompt lives in src/ so the app's test runner covers it and the
 * rotation table is generated from the same data the UI renders. This file is
 * just the function's door onto it.
 */
export {
  SYSTEM_PROMPT,
  contextBlock,
  type CoachContext,
} from '../src/app/core/coach/coach-prompt';
