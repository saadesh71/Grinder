import type { ReviewState } from '../core/spaced-repetition';

export type Track = 'DSA' | 'HLD' | 'LLD';

/** Foundations run first; applied problems come after the foundations are done. */
export type RotationKind = 'foundation' | 'applied';

export type ItemStatus = 'not_started' | 'in_progress' | 'completed';

export interface Source {
  readonly label: string;
  readonly url: string;
}

/**
 * The static half of a rotation item: title, sources, reading, problem set.
 * Lives in code, never in storage — storage only holds what the user changed.
 */
export interface RotationDefinition {
  readonly rotationNumber: number;
  readonly track: Track;
  readonly kind: RotationKind;
  readonly title: string;
  /**
   * Ordered candidate sources — first is primary, the rest supplementary.
   * Order is meaningful (PLAN_v2.md: "follow it") and preserved through to the UI.
   */
  readonly sources: readonly Source[];
  /** Grokking Algorithms chapter to read first. DSA items only, and not all of them. */
  readonly grokkingChapter?: number | readonly number[];
  /** Key into PROBLEM_SETS. DSA items only. */
  readonly problemSet?: number;
  /** Short workflow hint — e.g. "Read the thread-safety section", "study -> close -> implement from scratch". */
  readonly notes?: string;
}

/** The mutable half: one row per rotation slot per plan. */
export interface RotationItem {
  readonly id: string;
  readonly planId: string;
  readonly rotationNumber: number;
  readonly track: Track;
  readonly title: string;
  readonly status: ItemStatus;
  /** Only meaningful when the definition has a grokkingChapter. */
  readonly chapterRead: boolean;
  readonly readingNotes: string | null;
  readonly completedAt: string | null;
  /**
   * HLD/LLD only: did this take real effort to complete? Set at completion
   * time (or any time after); decides which spaced-repetition track the item
   * enters once it's marked done. DSA has no per-item equivalent — its
   * "needed help" signal lives on the individual Problem instead.
   */
  readonly neededHelp: boolean;
  /**
   * HLD/LLD only: spaced-repetition state for the item as a whole (DSA
   * reviews individual problems instead — see Problem.review). Null until the
   * item is first completed.
   */
  readonly review: ReviewState | null;
}
