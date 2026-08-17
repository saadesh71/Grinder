import type { ReviewState } from '../core/spaced-repetition';

export type Difficulty = 'easy' | 'medium' | 'hard';

/** Static problem definition, from PLAN.md's per-pattern problem sets. */
export interface ProblemDefinition {
  /** LeetCode slug — also the stable key linking a stored problem to its definition. */
  readonly slug: string;
  readonly title: string;
  readonly difficulty: Difficulty;
}

/** The mutable half: one row per problem per rotation item. */
export interface Problem {
  readonly id: string;
  readonly rotationItemId: string;
  readonly slug: string;
  readonly title: string;
  readonly url: string;
  readonly difficulty: Difficulty;
  readonly solved: boolean;
  /** Set when the 15-minute rule kicked in. Decides the review track once solved. */
  readonly neededHelp: boolean;
  /** Spaced-repetition state. Null until the problem is first solved. */
  readonly review: ReviewState | null;
}

export const LEETCODE_BASE = 'https://leetcode.com/problems/';

export function problemUrl(slug: string): string {
  return `${LEETCODE_BASE}${slug}/`;
}
