import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { chapterLabel } from '../../data/grokking.data';
import type { DueReviewItem } from '../../core/state/progress.store';
import { ProgressStore } from '../../core/state/progress.store';
import { PlanStore } from '../../core/state/plan.store';
import { ProgressBar } from '../../ui/progress-bar/progress-bar';
import { StuckModal } from '../../ui/stuck-modal/stuck-modal';

/** Review instructions per PLAN_v2.md's "Review format by track" table. */
const REVIEW_INSTRUCTIONS: Readonly<Record<'DSA' | 'HLD' | 'LLD', string>> = {
  DSA: 'Solve cold with a timer, no hints, 20 min max.',
  HLD: 'Open a blank doc, write the concept and trade-offs unscripted, then compare to your notes.',
  LLD: 'Open a blank C# file and implement the pattern from scratch.',
};

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, ProgressBar, StuckModal],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private readonly store = inject(ProgressStore);
  private readonly planStore = inject(PlanStore);

  protected readonly loading = this.store.loading;
  protected readonly current = this.store.currentView;
  protected readonly dueReviews = this.store.dueReviews;
  protected readonly streak = this.planStore.streak;
  protected readonly showedUpToday = this.planStore.showedUpToday;
  protected readonly completedCount = this.store.completedCount;
  protected readonly totalCount = this.store.totalCount;

  protected readonly stuckOpen = signal(false);

  protected readonly greeting = computed(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  });

  /** What the hero card asks the user to do next, in one line. */
  protected readonly currentNextStep = computed(() => {
    const view = this.current();
    if (!view) return null;

    if (view.definition.track !== 'DSA') {
      return view.definition.track === 'HLD'
        ? 'Read the sources in order, then explain the trade-offs unscripted.'
        : 'Read it, look at the example, then type it from a blank file.';
    }
    if (view.hasChapter && !view.item.chapterRead) {
      const chapter = view.definition.grokkingChapter!;
      return `Read Grokking ${chapterLabel(chapter)} in full before touching the problems.`;
    }
    const remaining = view.problemCount - view.solvedCount;
    return remaining > 0
      ? `${remaining} problem${remaining === 1 ? '' : 's'} left in this set.`
      : 'Everything ticked — mark the chapter read to close this out.';
  });

  protected readonly streakLabel = computed(() => {
    const streak = this.streak();
    if (streak === 0) return 'Start a streak today';
    return `${streak} day${streak === 1 ? '' : 's'}`;
  });

  /** The next unsolved problem in the current DSA item, once its chapter is read. */
  protected readonly nextProblem = computed(() => {
    const view = this.current();
    if (!view || view.definition.track !== 'DSA') return null;
    if (view.hasChapter && !view.item.chapterRead) return null;
    return view.problems.find((problem) => !problem.solved) ?? null;
  });

  protected instructionsFor(item: DueReviewItem): string {
    return REVIEW_INSTRUCTIONS[item.track];
  }

  protected passReview(item: DueReviewItem): void {
    if (item.kind === 'problem') void this.store.recordProblemReview(item.id, true);
    else void this.store.recordItemReview(item.id, true);
  }

  protected struggleReview(item: DueReviewItem): void {
    if (item.kind === 'problem') void this.store.recordProblemReview(item.id, false);
    else void this.store.recordItemReview(item.id, false);
  }
}
