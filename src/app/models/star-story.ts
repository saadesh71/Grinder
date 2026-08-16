export type StoryStatus = 'not_written' | 'draft' | 'ready';

export interface StarStory {
  readonly id: string;
  readonly planId: string;
  readonly title: string;
  readonly status: StoryStatus;
  readonly notes: string;
}

export const STORY_STATUS_LABELS: Readonly<Record<StoryStatus, string>> = {
  not_written: 'Not written',
  draft: 'Draft',
  ready: 'Ready',
};
