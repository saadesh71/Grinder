import { Component, computed, inject } from '@angular/core';

import { STORY_STATUS_LABELS, type StoryStatus } from '../../models/star-story';
import { ProgressStore } from '../../core/state/progress.store';

const STATUSES: readonly StoryStatus[] = ['not_written', 'draft', 'ready'];

@Component({
  selector: 'app-behavioral',
  templateUrl: './behavioral.html',
  styleUrl: './behavioral.css',
})
export class Behavioral {
  private readonly store = inject(ProgressStore);

  protected readonly statuses = STATUSES;
  protected readonly statusLabels = STORY_STATUS_LABELS;
  protected readonly loading = this.store.loading;
  protected readonly stories = this.store.starStories;

  protected readonly readyCount = computed(
    () => this.stories().filter((story) => story.status === 'ready').length,
  );

  protected onStatusChange(storyId: string, value: string): void {
    void this.store.setStoryStatus(storyId, value as StoryStatus);
  }

  /** Notes save on blur rather than per keystroke — one write per edit. */
  protected onNotesBlur(storyId: string, value: string): void {
    void this.store.setStoryNotes(storyId, value);
  }
}
