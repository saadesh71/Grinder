import { addDays } from './date';

/**
 * Interval-based spaced repetition ("Design A" from PLAN_v2.md).
 *
 * Two tracks: something that went smoothly the first time reviews on a slow
 * cadence; something flagged "needed help" reviews sooner, because it's more
 * likely to not have stuck. Failing a review always drops back to the
 * accelerated track at stage 0, regardless of where it started — a failure is
 * itself evidence the item needs the tighter cadence.
 */
export type ReviewTrack = 'normal' | 'accelerated';

export const REVIEW_INTERVALS: Readonly<Record<ReviewTrack, readonly number[]>> = {
  normal: [3, 10, 30],
  accelerated: [1, 4, 14],
};

export interface ReviewState {
  readonly track: ReviewTrack;
  /** Index into REVIEW_INTERVALS[track] for the review that's currently scheduled. */
  readonly stage: number;
  readonly nextReviewDate: string | null;
  /** Passed every review on its track — out of the rotation, no more scheduled reviews. */
  readonly graduated: boolean;
}

/** Called the moment something is first solved/completed. */
export function startReview(neededHelp: boolean, today: string): ReviewState {
  const track: ReviewTrack = neededHelp ? 'accelerated' : 'normal';
  return {
    track,
    stage: 0,
    nextReviewDate: addDays(today, REVIEW_INTERVALS[track][0]),
    graduated: false,
  };
}

/** Called after the user attempts a due review and reports whether it went well. */
export function recordReviewResult(
  state: ReviewState,
  passed: boolean,
  today: string,
): ReviewState {
  if (!passed) {
    return {
      track: 'accelerated',
      stage: 0,
      nextReviewDate: addDays(today, REVIEW_INTERVALS.accelerated[0]),
      graduated: false,
    };
  }

  const nextStage = state.stage + 1;
  const intervals = REVIEW_INTERVALS[state.track];
  if (nextStage >= intervals.length) {
    return { ...state, stage: nextStage, nextReviewDate: null, graduated: true };
  }
  return { ...state, stage: nextStage, nextReviewDate: addDays(today, intervals[nextStage]) };
}

export function isDue(state: ReviewState | null | undefined, today: string): boolean {
  return (
    !!state && !state.graduated && state.nextReviewDate !== null && state.nextReviewDate <= today
  );
}

export interface DueEntry<T> {
  readonly entity: T;
  readonly state: ReviewState;
}

/**
 * Caps the due list at `limit`, weighting accelerated-track items 3x — per
 * PLAN_v2.md, items that needed help are "3x more likely to appear when
 * multiple items are due same day". Weighted sampling without replacement;
 * deterministic when `random` is supplied (for tests).
 */
export function selectDueQueue<T>(
  due: readonly DueEntry<T>[],
  limit: number,
  random: () => number = Math.random,
): DueEntry<T>[] {
  if (due.length <= limit) return [...due];

  const pool = due.map((entry) => ({ entry, weight: entry.state.track === 'accelerated' ? 3 : 1 }));
  const picked: DueEntry<T>[] = [];

  while (picked.length < limit && pool.length > 0) {
    const total = pool.reduce((sum, item) => sum + item.weight, 0);
    let roll = random() * total;
    let index = 0;
    while (index < pool.length - 1 && roll > pool[index].weight) {
      roll -= pool[index].weight;
      index += 1;
    }
    picked.push(pool[index].entry);
    pool.splice(index, 1);
  }

  return picked;
}
