import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

import type { RotationItemView } from '../../core/rotation-status';
import { ProgressStore } from '../../core/state/progress.store';

@Component({
  selector: 'app-completed',
  templateUrl: './completed.html',
  styleUrl: './completed.css',
})
export class Completed {
  private readonly store = inject(ProgressStore);
  private readonly router = inject(Router);

  protected readonly loading = this.store.loading;
  protected readonly query = signal('');
  protected readonly revisionItemIds = this.store.revisionItemIds;

  protected readonly items = computed(() => {
    const needle = this.query().trim().toLowerCase();
    const completed = this.store.completedViews();
    if (!needle) return completed;
    return completed.filter(
      (view) =>
        view.definition.title.toLowerCase().includes(needle) ||
        view.definition.track.toLowerCase().includes(needle),
    );
  });

  protected readonly total = computed(() => this.store.completedViews().length);

  protected onSearch(value: string): void {
    this.query.set(value);
  }

  protected inRevisionQueue(view: RotationItemView): boolean {
    return this.revisionItemIds().has(view.item.id);
  }

  protected toggleRevision(view: RotationItemView): void {
    if (this.inRevisionQueue(view)) {
      const entry = this.store
        .revisionQueue()
        .find((candidate) => candidate.rotationItemId === view.item.id);
      if (entry) void this.store.removeFromRevisionQueue(entry.id);
    } else {
      void this.store.addToRevisionQueue(view.item.id);
    }
  }

  /**
   * Hands the coach the context it needs for job #1, revision weaving, so the
   * user does not have to retype what they finished.
   */
  protected sendToCoach(view: RotationItemView): void {
    void this.router.navigate(['/coach'], {
      queryParams: {
        intent: 'revision',
        item: view.definition.rotationNumber,
      },
    });
  }
}
