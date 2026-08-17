import type { Plan, PlanName } from '../../models/plan';
import type { Problem } from '../../models/problem';
import type { RevisionEntry } from '../../models/revision';
import type { RotationItem } from '../../models/rotation';
import type { StarStory } from '../../models/star-story';

/** Everything the app needs for one plan, in a single read. */
export interface PlanSnapshot {
  readonly plan: Plan;
  readonly rotationItems: readonly RotationItem[];
  readonly problems: readonly Problem[];
  readonly starStories: readonly StarStory[];
  readonly revisionQueue: readonly RevisionEntry[];
}

/**
 * `status`/`completedAt` are written by the store rather than the UI: for DSA
 * items they are derived from the chapter box and the problem list, and for
 * HLD/LLD they follow the single completion checkbox.
 */
export type RotationItemPatch = Partial<
  Pick<
    RotationItem,
    'chapterRead' | 'readingNotes' | 'status' | 'completedAt' | 'neededHelp' | 'review'
  >
>;
export type ProblemPatch = Partial<Pick<Problem, 'solved' | 'neededHelp' | 'review'>>;
export type StarStoryPatch = Partial<Pick<StarStory, 'status' | 'notes'>>;

/**
 * The single seam between the app and wherever data lives.
 *
 * Every page and store talks to this and nothing else, so swapping the
 * localStorage adapter for the Supabase one is a provider change rather than
 * a rewrite. All methods are async even when the local adapter answers
 * synchronously — otherwise the Supabase adapter could not satisfy the type.
 */
export interface StoragePort {
  listPlans(): Promise<readonly Plan[]>;
  getActivePlan(): Promise<Plan>;
  setActivePlan(planName: PlanName): Promise<Plan>;

  /** Reads (and seeds, on first access) all data for one plan. */
  loadPlan(planId: string): Promise<PlanSnapshot>;

  updateRotationItem(id: string, patch: RotationItemPatch): Promise<RotationItem>;
  updateProblem(id: string, patch: ProblemPatch): Promise<Problem>;
  updateStarStory(id: string, patch: StarStoryPatch): Promise<StarStory>;

  addToRevisionQueue(planId: string, rotationItemId: string): Promise<RevisionEntry>;
  removeFromRevisionQueue(id: string): Promise<void>;

  /** Records a day of activity and returns the plan with its updated streak. */
  recordActivity(planId: string, today: string): Promise<Plan>;

  /** Wipes progress for one plan and re-seeds it from the static data. */
  resetPlan(planId: string): Promise<PlanSnapshot>;
}
