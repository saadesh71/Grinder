import { Component, effect, inject, input, signal } from '@angular/core';

import { ROTATION_BY_NUMBER } from '../../data/rotation.data';
import type { CoachIntent } from '../../models/chat';
import { CoachStore } from '../../core/state/coach.store';
import { ProgressStore } from '../../core/state/progress.store';

interface QuickAction {
  readonly intent: CoachIntent;
  readonly label: string;
  readonly prompt: string;
}

/** The three jobs PLAN.md defines for the coach, one tap each. */
const QUICK_ACTIONS: readonly QuickAction[] = [
  {
    intent: 'revision',
    label: 'Weave in revision',
    prompt:
      'I want to revisit something I already finished. How do I fold it back into the rotation as spaced repetition without disrupting where I am now?',
  },
  {
    intent: 'new_topic',
    label: 'Plan a new topic',
    prompt:
      'I want to learn a new topic. Break it into rotation-style components with sources, in the same format as the existing rotation, and slot it after the current end.',
  },
  {
    intent: 'pace',
    label: 'Adjust the pace',
    prompt:
      'An item took me longer than expected. Recalibrate your estimates for similar upcoming items and flag anything downstream that needs replanning.',
  },
];

@Component({
  selector: 'app-coach',
  templateUrl: './coach.html',
  styleUrl: './coach.css',
})
export class Coach {
  /** Bound from query params by withComponentInputBinding(). */
  readonly intent = input<string | undefined>();
  readonly item = input<string | undefined>();

  private readonly store = inject(CoachStore);
  private readonly progress = inject(ProgressStore);

  protected readonly quickActions = QUICK_ACTIONS;
  protected readonly messages = this.store.messages;
  protected readonly sending = this.store.sending;
  protected readonly isEmpty = this.store.isEmpty;
  protected readonly draft = signal('');
  protected readonly pendingIntent = signal<CoachIntent | undefined>(undefined);

  constructor() {
    // Arriving from "Send to coach" on the Completed page pre-fills the box
    // with the item's context rather than making the user retype it.
    effect(() => {
      const rotationNumber = Number(this.item());
      if (!Number.isFinite(rotationNumber)) return;

      const definition = ROTATION_BY_NUMBER.get(rotationNumber);
      if (!definition) return;

      const intent = this.intent() as CoachIntent | undefined;
      this.pendingIntent.set(intent ?? 'revision');
      this.draft.set(
        `I want to revisit #${definition.rotationNumber} ${definition.title} (${definition.track}). ` +
          `How do I fold it back in without breaking my current position in the rotation?`,
      );
    });
  }

  protected onDraft(value: string): void {
    this.draft.set(value);
  }

  protected useQuickAction(action: QuickAction): void {
    this.pendingIntent.set(action.intent);
    this.draft.set(action.prompt);
  }

  protected submit(): void {
    const text = this.draft();
    if (!text.trim() || this.sending()) return;

    this.draft.set('');
    const intent = this.pendingIntent();
    this.pendingIntent.set(undefined);
    void this.store.send(text, intent);
  }

  /** Enter sends; Shift+Enter makes a new line. */
  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.submit();
    }
  }

  protected stop(): void {
    this.store.stop();
  }

  protected clear(): void {
    this.store.clear();
  }

  protected get currentTitle(): string | null {
    const view = this.progress.currentView();
    return view ? `#${view.definition.rotationNumber} ${view.definition.title}` : null;
  }
}
