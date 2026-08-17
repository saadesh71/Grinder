import { inject, Service } from '@angular/core';
import type { PostgrestError, SupabaseClient } from '@supabase/supabase-js';

import type { Plan, PlanName } from '../../models/plan';
import type { Difficulty, Problem } from '../../models/problem';
import type { RevisionEntry } from '../../models/revision';
import type { ItemStatus, RotationItem, Track } from '../../models/rotation';
import type { StarStory, StoryStatus } from '../../models/star-story';
import type { ReviewState, ReviewTrack } from '../spaced-repetition';
import { advanceStreak } from '../streak';
import { Supabase } from '../supabase.client';
import { PLAN_DEFINITIONS, seedRotation, seedStarStories } from './seed';
import type {
  PlanSnapshot,
  ProblemPatch,
  RotationItemPatch,
  StarStoryPatch,
  StoragePort,
} from './storage.port';

/* ---------- row shapes (snake_case, as stored) ---------- */

interface PlanRow {
  id: string;
  plan_name: PlanName;
  label: string;
  is_active: boolean;
  streak_count: number;
  last_active_date: string | null;
}

/** Flattened onto both `rotation_items` and `problems` — see reviewColumns()/toReview(). */
interface ReviewColumns {
  review_track: ReviewTrack | null;
  review_stage: number | null;
  review_next_date: string | null;
  review_graduated: boolean | null;
}

interface RotationItemRow extends ReviewColumns {
  id: string;
  plan_id: string;
  rotation_number: number;
  track: Track;
  title: string;
  status: ItemStatus;
  chapter_read: boolean;
  reading_notes: string | null;
  completed_at: string | null;
  needed_help: boolean;
}

interface ProblemRow extends ReviewColumns {
  id: string;
  rotation_item_id: string;
  slug: string;
  title: string;
  url: string;
  difficulty: Difficulty;
  solved: boolean;
  needed_help: boolean;
}

interface StarStoryRow {
  id: string;
  plan_id: string;
  title: string;
  status: StoryStatus;
  notes: string | null;
}

interface RevisionRow {
  id: string;
  plan_id: string;
  rotation_item_id: string;
  added_at: string;
}

/* ---------- review state <-> columns ---------- */

function toReview(row: ReviewColumns): ReviewState | null {
  if (row.review_track === null) return null;
  return {
    track: row.review_track,
    stage: row.review_stage ?? 0,
    nextReviewDate: row.review_next_date,
    graduated: row.review_graduated ?? false,
  };
}

function reviewColumns(review: ReviewState | null): ReviewColumns {
  return {
    review_track: review?.track ?? null,
    review_stage: review?.stage ?? null,
    review_next_date: review?.nextReviewDate ?? null,
    review_graduated: review?.graduated ?? null,
  };
}

/* ---------- mappers ---------- */

const toPlan = (row: PlanRow): Plan => ({
  id: row.id,
  planName: row.plan_name,
  label: row.label,
  isActive: row.is_active,
  streakCount: row.streak_count,
  lastActiveDate: row.last_active_date,
});

const toItem = (row: RotationItemRow): RotationItem => ({
  id: row.id,
  planId: row.plan_id,
  rotationNumber: row.rotation_number,
  track: row.track,
  title: row.title,
  status: row.status,
  chapterRead: row.chapter_read,
  readingNotes: row.reading_notes,
  completedAt: row.completed_at,
  neededHelp: row.needed_help,
  review: toReview(row),
});

const toProblem = (row: ProblemRow): Problem => ({
  id: row.id,
  rotationItemId: row.rotation_item_id,
  slug: row.slug,
  title: row.title,
  url: row.url,
  difficulty: row.difficulty,
  solved: row.solved,
  neededHelp: row.needed_help,
  review: toReview(row),
});

const toStory = (row: StarStoryRow): StarStory => ({
  id: row.id,
  planId: row.plan_id,
  title: row.title,
  status: row.status,
  notes: row.notes ?? '',
});

const toRevision = (row: RevisionRow): RevisionEntry => ({
  id: row.id,
  planId: row.plan_id,
  rotationItemId: row.rotation_item_id,
  addedAt: row.added_at,
});

function fail(context: string, error: PostgrestError | null): never | void {
  if (error) throw new Error(`${context}: ${error.message}`);
}

/**
 * Supabase implementation of StoragePort. Same contract as the localStorage
 * adapter, so pages and stores are unchanged.
 *
 * user_id is never set explicitly — the column defaults to auth.uid() and RLS
 * enforces it, so a bug here cannot write rows onto another account.
 */
@Service({ autoProvided: false })
export class SupabaseStorageAdapter implements StoragePort {
  private readonly supabase = inject(Supabase);

  /** Resolved per call, so construction does not race Supabase.init(). */
  private get db(): SupabaseClient {
    return this.supabase.require();
  }

  async listPlans(): Promise<readonly Plan[]> {
    const { data, error } = await this.db
      .from('plans')
      .select('*')
      .order('created_at', { ascending: true });
    fail('Could not load plans', error);

    const rows = (data ?? []) as PlanRow[];
    return rows.length > 0 ? rows.map(toPlan) : this.seedPlans();
  }

  async getActivePlan(): Promise<Plan> {
    const plans = await this.listPlans();
    return plans.find((plan) => plan.isActive) ?? plans[0];
  }

  async setActivePlan(planName: PlanName): Promise<Plan> {
    const plans = await this.listPlans();
    const target = plans.find((plan) => plan.planName === planName) ?? plans[0];

    // Two writes rather than one: Postgres has no "set this row true and the
    // rest false" in a single update without a CTE.
    fail(
      'Could not clear the active plan',
      (await this.db.from('plans').update({ is_active: false }).neq('id', target.id)).error,
    );
    const { data, error } = await this.db
      .from('plans')
      .update({ is_active: true })
      .eq('id', target.id)
      .select()
      .single();
    fail('Could not set the active plan', error);
    return toPlan(data as PlanRow);
  }

  async loadPlan(planId: string): Promise<PlanSnapshot> {
    const plan = await this.requirePlan(planId);

    let items = await this.fetchItems(planId);
    if (items.length === 0) {
      await this.seedPlanData(planId);
      items = await this.fetchItems(planId);
    }

    const itemIds = items.map((item) => item.id);

    const [problems, stories, revisions] = await Promise.all([
      itemIds.length
        ? this.db.from('problems').select('*').in('rotation_item_id', itemIds)
        : Promise.resolve({ data: [], error: null }),
      this.db.from('star_stories').select('*').eq('plan_id', planId),
      this.db.from('revision_queue').select('*').eq('plan_id', planId),
    ]);

    fail('Could not load problems', problems.error);
    fail('Could not load STAR stories', stories.error);
    fail('Could not load the revision queue', revisions.error);

    return {
      plan,
      rotationItems: items.map(toItem),
      problems: ((problems.data ?? []) as ProblemRow[]).map(toProblem),
      starStories: ((stories.data ?? []) as StarStoryRow[]).map(toStory),
      revisionQueue: ((revisions.data ?? []) as RevisionRow[]).map(toRevision),
    };
  }

  async updateRotationItem(id: string, patch: RotationItemPatch): Promise<RotationItem> {
    const payload: Record<string, unknown> = {};
    if (patch.chapterRead !== undefined) payload['chapter_read'] = patch.chapterRead;
    if (patch.readingNotes !== undefined) payload['reading_notes'] = patch.readingNotes;
    if (patch.status !== undefined) payload['status'] = patch.status;
    if (patch.completedAt !== undefined) payload['completed_at'] = patch.completedAt;
    if (patch.neededHelp !== undefined) payload['needed_help'] = patch.neededHelp;
    if (patch.review !== undefined) Object.assign(payload, reviewColumns(patch.review));

    const { data, error } = await this.db
      .from('rotation_items')
      .update(payload)
      .eq('id', id)
      .select()
      .single();
    fail('Could not update the rotation item', error);
    return toItem(data as RotationItemRow);
  }

  async updateProblem(id: string, patch: ProblemPatch): Promise<Problem> {
    const payload: Record<string, unknown> = {};
    if (patch.solved !== undefined) payload['solved'] = patch.solved;
    if (patch.neededHelp !== undefined) payload['needed_help'] = patch.neededHelp;
    if (patch.review !== undefined) Object.assign(payload, reviewColumns(patch.review));

    const { data, error } = await this.db
      .from('problems')
      .update(payload)
      .eq('id', id)
      .select()
      .single();
    fail('Could not update the problem', error);
    return toProblem(data as ProblemRow);
  }

  async updateStarStory(id: string, patch: StarStoryPatch): Promise<StarStory> {
    const payload: Record<string, unknown> = {};
    if (patch.status !== undefined) payload['status'] = patch.status;
    if (patch.notes !== undefined) payload['notes'] = patch.notes;

    const { data, error } = await this.db
      .from('star_stories')
      .update(payload)
      .eq('id', id)
      .select()
      .single();
    fail('Could not update the STAR story', error);
    return toStory(data as StarStoryRow);
  }

  async addToRevisionQueue(planId: string, rotationItemId: string): Promise<RevisionEntry> {
    // Unique (plan_id, rotation_item_id) makes this idempotent.
    const { data, error } = await this.db
      .from('revision_queue')
      .upsert(
        { plan_id: planId, rotation_item_id: rotationItemId },
        { onConflict: 'plan_id,rotation_item_id' },
      )
      .select()
      .single();
    fail('Could not queue the item for revision', error);
    return toRevision(data as RevisionRow);
  }

  async removeFromRevisionQueue(id: string): Promise<void> {
    fail(
      'Could not remove the item from the revision queue',
      (await this.db.from('revision_queue').delete().eq('id', id)).error,
    );
  }

  async recordActivity(planId: string, today: string): Promise<Plan> {
    const plan = await this.requirePlan(planId);
    const next = advanceStreak(
      { streakCount: plan.streakCount, lastActiveDate: plan.lastActiveDate },
      today,
    );

    const { data, error } = await this.db
      .from('plans')
      .update({ streak_count: next.streakCount, last_active_date: next.lastActiveDate })
      .eq('id', planId)
      .select()
      .single();
    fail('Could not record activity', error);
    return toPlan(data as PlanRow);
  }

  async resetPlan(planId: string): Promise<PlanSnapshot> {
    // rotation_items cascades to problems; star_stories and revision_queue
    // hang off plan_id directly.
    fail(
      'Could not clear rotation items',
      (await this.db.from('rotation_items').delete().eq('plan_id', planId)).error,
    );
    fail(
      'Could not clear STAR stories',
      (await this.db.from('star_stories').delete().eq('plan_id', planId)).error,
    );
    fail(
      'Could not clear the revision queue',
      (await this.db.from('revision_queue').delete().eq('plan_id', planId)).error,
    );
    fail(
      'Could not reset the streak',
      (
        await this.db
          .from('plans')
          .update({ streak_count: 0, last_active_date: null })
          .eq('id', planId)
      ).error,
    );

    return this.loadPlan(planId);
  }

  /* ---------- internals ---------- */

  private async fetchItems(planId: string): Promise<RotationItemRow[]> {
    const { data, error } = await this.db
      .from('rotation_items')
      .select('*')
      .eq('plan_id', planId)
      .order('rotation_number', { ascending: true });
    fail('Could not load rotation items', error);
    return (data ?? []) as RotationItemRow[];
  }

  private async requirePlan(planId: string): Promise<Plan> {
    const { data, error } = await this.db.from('plans').select('*').eq('id', planId).single();
    fail('Could not load the plan', error);
    return toPlan(data as PlanRow);
  }

  private async seedPlans(): Promise<Plan[]> {
    const { data, error } = await this.db
      .from('plans')
      .insert(
        PLAN_DEFINITIONS.map((definition, index) => ({
          plan_name: definition.name,
          label: definition.label,
          is_active: index === 0,
        })),
      )
      .select();
    fail('Could not create the plans', error);
    return ((data ?? []) as PlanRow[]).map(toPlan);
  }

  /** Writes the 44 rotation items and their 93 problems for a plan. */
  private async seedPlanData(planId: string): Promise<void> {
    const { rotationItems, problems } = seedRotation(planId);

    fail(
      'Could not seed rotation items',
      (
        await this.db.from('rotation_items').insert(
          rotationItems.map((item) => ({
            id: item.id,
            plan_id: item.planId,
            rotation_number: item.rotationNumber,
            track: item.track,
            title: item.title,
            status: item.status,
            chapter_read: item.chapterRead,
          })),
        )
      ).error,
    );

    fail(
      'Could not seed problems',
      (
        await this.db.from('problems').insert(
          problems.map((problem) => ({
            id: problem.id,
            rotation_item_id: problem.rotationItemId,
            slug: problem.slug,
            title: problem.title,
            url: problem.url,
            difficulty: problem.difficulty,
          })),
        )
      ).error,
    );

    fail(
      'Could not seed STAR stories',
      (
        await this.db.from('star_stories').insert(
          seedStarStories(planId).map((story) => ({
            id: story.id,
            plan_id: story.planId,
            title: story.title,
            status: story.status,
            notes: story.notes,
          })),
        )
      ).error,
    );
  }
}
