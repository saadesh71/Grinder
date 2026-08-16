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
  /** Set when the 15-minute rule kicked in. Drives cold re-solve picks. */
  readonly neededHelp: boolean;
  /** Re-solved cold on a later spaced-repetition pass. */
  readonly coldSolved: boolean;
}

export const LEETCODE_BASE = 'https://leetcode.com/problems/';

export function problemUrl(slug: string): string {
  return `${LEETCODE_BASE}${slug}/`;
}
