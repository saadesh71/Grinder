import { previousIsoDate } from './date';

export interface StreakState {
  readonly streakCount: number;
  readonly lastActiveDate: string | null;
}

/**
 * "Days shown up, not problems solved."
 *
 * Called on the first meaningful interaction of a day — ticking a checkbox or
 * sending the coach a message. Opening the app is deliberately not enough.
 */
export function advanceStreak(state: StreakState, today: string): StreakState {
  const { streakCount, lastActiveDate } = state;

  if (lastActiveDate === today) {
    return state; // already counted today
  }
  if (lastActiveDate === previousIsoDate(today)) {
    return { streakCount: streakCount + 1, lastActiveDate: today };
  }
  // First ever, or the chain broke.
  return { streakCount: 1, lastActiveDate: today };
}

/**
 * A streak shown on screen is stale once the user misses a day. This reports
 * what the streak is *worth right now* without writing anything.
 */
export function displayedStreak(state: StreakState, today: string): number {
  const { streakCount, lastActiveDate } = state;
  if (!lastActiveDate) return 0;
  if (lastActiveDate === today || lastActiveDate === previousIsoDate(today)) {
    return streakCount;
  }
  return 0;
}
