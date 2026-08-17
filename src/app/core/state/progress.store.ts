import { computed, inject, signal, Service } from '@angular/core';

import { ROTATION, ROTATION_BY_NUMBER } from '../../data/rotation.data';
import type { PlanName } from '../../models/plan';
import type { Problem } from '../../models/problem';
import type { RevisionEntry } from '../../models/revision';
import type { RotationItem, Track } from '../../models/rotation';
import type { StarStory, StoryStatus } from '../../models/star-story';
import { todayIso } from '../date';
import { buildView, deriveStatus, type RotationItemView } from '../rotation-status';
import {
  isDue,
  recordReviewResult,
  selectDueQueue,
  startReview,
  type DueEntry,
  type ReviewState,
} from '../spaced-repetition';
import type {
  PlanSnapshot,
  ProblemPatch,
  RotationItemPatch,
  StoragePort,
} from '../storage/storage.port';
import { STORAGE } from '../storage/storage.token';
import { PlanStore } from './plan.store';

/**
 * One entry in the session-start review queue. DSA reviews individual
 * problems; HLD/LLD review the rotation item as a whole (see
 * RotationItem.review / Problem.review in the models for why).
 */
export interface DueReviewItem {
  readonly kind: 'problem' | 'rotation_item';
  readonly id: string;
  readonly track: Track;
  readonly title: string;
  readonly url: string | null;
  readonly state: ReviewState;
}

/** PLAN_v2.md: cap the session-start queue at 3 items / 15 minutes. */
const REVIEW_QUEUE_CAP = 3;

/**
 * Owns everything inside the active plan: rotation items, problems, STAR
 * stories, the revision queue, and spaced-repetition scheduling.
 *
 * Writes go to storage first, then update the signals. The write is small and
 * local (localStorage today, one row over the network later), so the extra
 * await costs nothing and the UI can never claim progress that was not saved.
 */
@Service()
export class ProgressStore {
  private readonly storage = inject(STORAGE);
  private readonly planStore = inject(PlanStore);

  private readonly itemsSignal = signal<readonly RotationItem[]>([]);
  private readonly problemsSignal = signal<readonly Problem[]>([]);
  private readonly storiesSignal = signal<readonly StarStory[]>([]);
  private readonly revisionSignal = signal<readonly RevisionEntry[]>([]);
  private readonly loadingSignal = signal(true);

  readonly loading = this.loadingSignal.asReadonly();
  readonly starStories = this.storiesSignal.asReadonly();
  readonly revisionQueue = this.revisionSignal.asReadonly();

  /** Problems grouped by rotation item, so views are built in one pass. */
  private readonly problemsByItem = computed(() => {
    const grouped = new Map<string, Problem[]>();
    for (const problem of this.problemsSignal()) {
      const bucket = grouped.get(problem.rotationItemId);
      if (bucket) bucket.push(problem);
      else grouped.set(problem.rotationItemId, [problem]);
    }
    return grouped;
  });

  /** All 44 items, in rotation order, joined to definitions and problems. */
  readonly views = computed<readonly RotationItemView[]>(() => {
    const byItem = this.problemsByItem();
    return this.itemsSignal()
      .map((item) => {
        const definition = ROTATION_BY_NUMBER.get(item.rotationNumber);
        if (!definition) return null;
        return buildView(item, definition, byItem.get(item.id) ?? []);
      })
      .filter((view): view is RotationItemView => view !== null)
      .sort((a, b) => a.definition.rotationNumber - b.definition.rotationNumber);
  });

  readonly activeViews = computed(() =>
    this.views().filter((view) => view.status !== 'completed'),
  );

  readonly completedViews = computed(() =>
    this.views()
      .filter((view) => view.status === 'completed')
      .sort((a, b) => (b.item.completedAt ?? '').localeCompare(a.item.completedAt ?? '')),
  );

  /** Lowest-numbered item that is not finished — where the user is right now. */
  readonly currentView = computed<RotationItemView | null>(
    () => this.activeViews()[0] ?? null,
  );

  readonly completedCount = computed(() => this.completedViews().length);
  readonly totalCount = computed(() => ROTATION.length);

  readonly overallProgress = computed(() => {
    const total = this.totalCount();
    return total === 0 ? 0 : this.completedCount() / total;
  });

  /**
   * Session-start spaced-repetition queue (PLAN_v2.md "Design A"): solved DSA
   * problems and completed HLD/LLD items due for review, capped at 3 and
   * weighted 3x toward whatever needed help the first time round.
   */
  readonly dueReviews = computed<readonly DueReviewItem[]>(() => {
    const today = todayIso();

    const dueProblems: DueEntry<DueReviewItem>[] = this.problemsSignal()
      .filter((problem) => isDue(problem.review, today))
      .map((problem) => ({
        state: problem.review!,
        entity: {
          kind: 'problem',
          id: problem.id,
          track: 'DSA',
          title: problem.title,
          url: problem.url,
          state: problem.review!,
        },
      }));

    const dueItems: DueEntry<DueReviewItem>[] = this.itemsSignal()
      .filter((item) => item.track !== 'DSA' && isDue(item.review, today))
      .map((item) => ({
        state: item.review!,
        entity: {
          kind: 'rotation_item',
          id: item.id,
          track: item.track,
          title: item.title,
          url: null,
          state: item.review!,
        },
      }));

    return selectDueQueue([...dueProblems, ...dueItems], REVIEW_QUEUE_CAP).map(
      (entry) => entry.entity,
    );
  });

  readonly revisionItemIds = computed(
    () => new Set(this.revisionSignal().map((entry) => entry.rotationItemId)),
  );

  async load(): Promise<void> {
    this.loadingSignal.set(true);
    try {
      const plan = await this.planStore.load();
      this.apply(await this.storage.loadPlan(plan.id));
    } finally {
      this.loadingSignal.set(false);
    }
  }

  async switchPlan(planName: PlanName): Promise<void> {
    this.loadingSignal.set(true);
    try {
      const plan = await this.planStore.switchTo(planName);
      this.apply(await this.storage.loadPlan(plan.id));
    } finally {
      this.loadingSignal.set(false);
    }
  }

  async resetActivePlan(): Promise<void> {
    const plan = this.planStore.activePlan();
    if (!plan) return;
    this.loadingSignal.set(true);
    try {
      this.apply(await this.storage.resetPlan(plan.id));
    } finally {
      this.loadingSignal.set(false);
    }
  }

  /* ---------- mutations ---------- */

  async setProblemSolved(problemId: string, solved: boolean): Promise<void> {
    const current = this.problemsSignal().find((problem) => problem.id === problemId);

    // Enter the review cycle the moment it's first solved; drop out if
    // unsolved again — an unsolved problem has nothing to review yet.
    let review: ReviewState | null | undefined;
    if (solved && current && !current.review) {
      review = startReview(current.neededHelp, todayIso());
    } else if (!solved) {
      review = null;
    }

    const patch: ProblemPatch = { solved, ...(review !== undefined && { review }) };
    const updated = await this.storage.updateProblem(problemId, patch);
    this.replaceProblem(updated);
    await this.syncDerivedStatus(updated.rotationItemId);
    await this.planStore.recordActivity();
  }

  async setProblemNeededHelp(problemId: string, neededHelp: boolean): Promise<void> {
    const updated = await this.storage.updateProblem(problemId, { neededHelp });
    this.replaceProblem(updated);
  }

  /** Session-start review queue: DSA problem passed or struggled with cold. */
  async recordProblemReview(problemId: string, passed: boolean): Promise<void> {
    const current = this.problemsSignal().find((problem) => problem.id === problemId);
    if (!current?.review) return;

    const review = recordReviewResult(current.review, passed, todayIso());
    const updated = await this.storage.updateProblem(problemId, { review });
    this.replaceProblem(updated);
    await this.planStore.recordActivity();
  }

  async setChapterRead(itemId: string, chapterRead: boolean): Promise<void> {
    const updated = await this.storage.updateRotationItem(itemId, { chapterRead });
    this.replaceItem(updated);
    await this.syncDerivedStatus(itemId);
    await this.planStore.recordActivity();
  }

  /** The single completion checkbox on HLD and LLD cards. */
  async setItemCompleted(itemId: string, completed: boolean): Promise<void> {
    const current = this.itemsSignal().find((item) => item.id === itemId);

    let review: ReviewState | null | undefined;
    if (completed && current && !current.review) {
      review = startReview(current.neededHelp, todayIso());
    } else if (!completed) {
      review = null;
    }

    const patch: RotationItemPatch = {
      status: completed ? 'completed' : 'not_started',
      completedAt: completed ? new Date().toISOString() : null,
      ...(review !== undefined && { review }),
    };
    const updated = await this.storage.updateRotationItem(itemId, patch);
    this.replaceItem(updated);
    await this.planStore.recordActivity();
  }

  /** HLD/LLD only — whether completing this took real effort. */
  async setItemNeededHelp(itemId: string, neededHelp: boolean): Promise<void> {
    const updated = await this.storage.updateRotationItem(itemId, { neededHelp });
    this.replaceItem(updated);
  }

  /** Session-start review queue: HLD/LLD item explained/implemented cold. */
  async recordItemReview(itemId: string, passed: boolean): Promise<void> {
    const current = this.itemsSignal().find((item) => item.id === itemId);
    if (!current?.review) return;

    const review = recordReviewResult(current.review, passed, todayIso());
    const updated = await this.storage.updateRotationItem(itemId, { review });
    this.replaceItem(updated);
    await this.planStore.recordActivity();
  }

  async setReadingNotes(itemId: string, readingNotes: string): Promise<void> {
    this.replaceItem(await this.storage.updateRotationItem(itemId, { readingNotes }));
  }

  async setStoryStatus(storyId: string, status: StoryStatus): Promise<void> {
    this.replaceStory(await this.storage.updateStarStory(storyId, { status }));
    await this.planStore.recordActivity();
  }

  async setStoryNotes(storyId: string, notes: string): Promise<void> {
    this.replaceStory(await this.storage.updateStarStory(storyId, { notes }));
  }

  async addToRevisionQueue(rotationItemId: string): Promise<void> {
    const plan = this.planStore.activePlan();
    if (!plan) return;
    const entry = await this.storage.addToRevisionQueue(plan.id, rotationItemId);
    this.revisionSignal.update((entries) =>
      entries.some((e) => e.id === entry.id) ? entries : [...entries, entry],
    );
  }

  async removeFromRevisionQueue(entryId: string): Promise<void> {
    await this.storage.removeFromRevisionQueue(entryId);
    this.revisionSignal.update((entries) => entries.filter((entry) => entry.id !== entryId));
  }

  /* ---------- internals ---------- */

  private apply(snapshot: PlanSnapshot): void {
    this.itemsSignal.set(snapshot.rotationItems);
    this.problemsSignal.set(snapshot.problems);
    this.storiesSignal.set(snapshot.starStories);
    this.revisionSignal.set(snapshot.revisionQueue);
  }

  /**
   * DSA status is derived from the chapter box and the problem list, but the
   * Completed page and any future SQL query read the stored column — so the
   * derived value is written back whenever its inputs change.
   */
  private async syncDerivedStatus(itemId: string): Promise<void> {
    const item = this.itemsSignal().find((candidate) => candidate.id === itemId);
    const definition = item && ROTATION_BY_NUMBER.get(item.rotationNumber);
    if (!item || !definition) return;

    const problems = this.problemsByItem().get(itemId) ?? [];
    const status = deriveStatus(item, definition, problems);
    if (status === item.status) return;

    this.replaceItem(
      await this.storage.updateRotationItem(itemId, {
        status,
        completedAt: status === 'completed' ? new Date().toISOString() : null,
      }),
    );
  }

  private replaceItem(item: RotationItem): void {
    this.itemsSignal.update((items) =>
      items.map((candidate) => (candidate.id === item.id ? item : candidate)),
    );
  }

  private replaceProblem(problem: Problem): void {
    this.problemsSignal.update((problems) =>
      problems.map((candidate) => (candidate.id === problem.id ? problem : candidate)),
    );
  }

  private replaceStory(story: StarStory): void {
    this.storiesSignal.update((stories) =>
      stories.map((candidate) => (candidate.id === story.id ? story : candidate)),
    );
  }
}
