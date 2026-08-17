import { Component, computed, inject, input, signal } from '@angular/core';

import { chapterLabel, chapterTitles } from '../../data/grokking.data';
import type { Problem } from '../../models/problem';
import type { RotationItemView } from '../../core/rotation-status';
import { ProgressStore } from '../../core/state/progress.store';
import { ProgressBar } from '../../ui/progress-bar/progress-bar';
import { StuckModal } from '../../ui/stuck-modal/stuck-modal';

@Component({
  selector: 'app-rotation-card',
  imports: [ProgressBar, StuckModal],
  templateUrl: './rotation-card.html',
  styleUrl: './rotation-card.css',
})
export class RotationCard {
  readonly view = input.required<RotationItemView>();
  /** Expanded by default when this is the item the user is currently on. */
  readonly startExpanded = input(false);

  private readonly store = inject(ProgressStore);
  private readonly expandedSignal = signal<boolean | null>(null);
  protected readonly stuckProblem = signal<Problem | null>(null);
  protected readonly stuckOpen = signal(false);

  protected readonly expanded = computed(
    () => this.expandedSignal() ?? this.startExpanded(),
  );

  protected readonly isDsa = computed(() => this.view().definition.track === 'DSA');
  protected readonly isComplete = computed(() => this.view().status === 'completed');

  protected readonly chapterText = computed(() => {
    const chapter = this.view().definition.grokkingChapter;
    if (chapter === undefined) return null;
    return `Grokking ${chapterLabel(chapter)} — ${chapterTitles(chapter)}`;
  });

  protected readonly statusLabel = computed(() => {
    switch (this.view().status) {
      case 'completed':
        return 'Completed';
      case 'in_progress':
        return 'In progress';
      default:
        return 'Not started';
    }
  });

  protected readonly countLabel = computed(() => {
    const view = this.view();
    if (!this.isDsa() || view.problemCount === 0) return null;
    return `${view.solvedCount}/${view.problemCount} problems`;
  });

  protected toggle(): void {
    this.expandedSignal.set(!this.expanded());
  }

  protected onChapterToggle(checked: boolean): void {
    void this.store.setChapterRead(this.view().item.id, checked);
  }

  protected onProblemToggle(problem: Problem, checked: boolean): void {
    void this.store.setProblemSolved(problem.id, checked);
  }

  protected onItemToggle(checked: boolean): void {
    void this.store.setItemCompleted(this.view().item.id, checked);
  }

  protected onItemNeededHelpToggle(checked: boolean): void {
    void this.store.setItemNeededHelp(this.view().item.id, checked);
  }

  protected openStuck(problem: Problem): void {
    this.stuckProblem.set(problem);
    this.stuckOpen.set(true);
  }

  protected onNeededHelp(): void {
    const problem = this.stuckProblem();
    if (problem) void this.store.setProblemNeededHelp(problem.id, true);
  }

  protected checkboxId(suffix: string): string {
    return `item-${this.view().item.id}-${suffix}`;
  }
}
