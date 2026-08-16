import { Component, computed, inject, signal } from '@angular/core';

import { MOCK_INTERVIEW_PHASE } from '../../data/rotation.data';
import type { Track } from '../../models/rotation';
import { ProgressStore } from '../../core/state/progress.store';
import { ProgressBar } from '../../ui/progress-bar/progress-bar';
import { RotationCard } from './rotation-card';

type Filter = 'all' | Track;

const FILTERS: readonly { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'DSA', label: 'DSA' },
  { value: 'HLD', label: 'HLD' },
  { value: 'LLD', label: 'LLD' },
];

@Component({
  selector: 'app-rotation',
  imports: [RotationCard, ProgressBar],
  templateUrl: './rotation.html',
  styleUrl: './rotation.css',
})
export class Rotation {
  private readonly store = inject(ProgressStore);

  protected readonly filters = FILTERS;
  protected readonly filter = signal<Filter>('all');
  protected readonly loading = this.store.loading;
  protected readonly completedCount = this.store.completedCount;
  protected readonly totalCount = this.store.totalCount;
  protected readonly overallProgress = this.store.overallProgress;
  protected readonly mockPhase = MOCK_INTERVIEW_PHASE;

  private readonly currentNumber = computed(
    () => this.store.currentView()?.definition.rotationNumber ?? -1,
  );

  /**
   * Completed items leave the list and live on the Completed page, so what
   * remains here is only what is still ahead.
   */
  protected readonly items = computed(() => {
    const track = this.filter();
    const active = this.store.activeViews();
    return track === 'all' ? active : active.filter((v) => v.definition.track === track);
  });

  protected readonly allDone = computed(
    () => !this.loading() && this.store.activeViews().length === 0,
  );

  protected isCurrent(rotationNumber: number): boolean {
    return rotationNumber === this.currentNumber();
  }
}
