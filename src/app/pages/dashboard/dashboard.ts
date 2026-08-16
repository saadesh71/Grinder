import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { chapterLabel } from '../../data/grokking.data';
import { ProgressStore } from '../../core/state/progress.store';
import { PlanStore } from '../../core/state/plan.store';
import { ProgressBar } from '../../ui/progress-bar/progress-bar';
import { StuckModal } from '../../ui/stuck-modal/stuck-modal';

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
  protected readonly coldResolve = this.store.coldResolve;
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
        ? 'ByteByteGo first, then the primer. Done when you can explain the trade-offs unscripted.'
        : 'Read it, look at the C# example, then type it from a blank file.';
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

  protected markColdSolved(problemId: string): void {
    void this.store.setProblemColdSolved(problemId, true);
  }
}
