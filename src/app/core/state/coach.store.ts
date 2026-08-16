import { computed, inject, signal, Service } from '@angular/core';

import type { ChatMessage, CoachIntent } from '../../models/chat';
import { CoachClient, CoachError, type CoachContext } from '../coach/coach.client';
import { PlanStore } from './plan.store';
import { ProgressStore } from './progress.store';

function id(): string {
  return crypto.randomUUID();
}

/**
 * Owns the coach conversation. History is per-session and deliberately not
 * persisted — the coach's job is to react to where the rotation is now, and
 * that state is rebuilt from the stores on every request.
 */
@Service()
export class CoachStore {
  private readonly client = inject(CoachClient);
  private readonly progress = inject(ProgressStore);
  private readonly plans = inject(PlanStore);

  private readonly messagesSignal = signal<readonly ChatMessage[]>([]);
  private readonly sendingSignal = signal(false);
  private controller: AbortController | null = null;

  readonly messages = this.messagesSignal.asReadonly();
  readonly sending = this.sendingSignal.asReadonly();
  readonly isEmpty = computed(() => this.messagesSignal().length === 0);

  async send(text: string, intent?: CoachIntent): Promise<void> {
    const content = text.trim();
    if (!content || this.sendingSignal()) return;

    const userMessage: ChatMessage = {
      id: id(),
      role: 'user',
      content,
      createdAt: new Date().toISOString(),
    };
    const replyId = id();

    this.messagesSignal.update((messages) => [
      ...messages,
      userMessage,
      {
        id: replyId,
        role: 'assistant' as const,
        content: '',
        createdAt: new Date().toISOString(),
        pending: true,
      },
    ]);

    this.sendingSignal.set(true);
    this.controller = new AbortController();

    // Sending a message counts as showing up.
    void this.plans.recordActivity();

    try {
      const history = this.messagesSignal()
        .filter((message) => !message.pending && !message.error)
        .map(({ role, content: body }) => ({ role, content: body }));

      const stream = this.client.stream(
        { messages: history, context: this.buildContext(intent) },
        this.controller.signal,
      );

      for await (const delta of stream) {
        this.patch(replyId, (message) => ({ ...message, content: message.content + delta }));
      }

      this.patch(replyId, (message) => ({ ...message, pending: false }));
    } catch (error) {
      const message =
        error instanceof CoachError
          ? error.message
          : (error as Error)?.name === 'AbortError'
            ? 'Stopped.'
            : 'Something went wrong talking to the coach.';
      this.patch(replyId, (reply) => ({ ...reply, pending: false, error: message }));
    } finally {
      this.sendingSignal.set(false);
      this.controller = null;
    }
  }

  stop(): void {
    this.controller?.abort();
  }

  clear(): void {
    this.stop();
    this.messagesSignal.set([]);
  }

  private patch(messageId: string, update: (message: ChatMessage) => ChatMessage): void {
    this.messagesSignal.update((messages) =>
      messages.map((message) => (message.id === messageId ? update(message) : message)),
    );
  }

  private buildContext(intent?: CoachIntent): CoachContext {
    const current = this.progress.currentView();
    return {
      streak: this.plans.streak(),
      completedCount: this.progress.completedCount(),
      totalCount: this.progress.totalCount(),
      currentItem: current
        ? {
            number: current.definition.rotationNumber,
            track: current.definition.track,
            title: current.definition.title,
          }
        : null,
      recentlyCompleted: this.progress
        .completedViews()
        .slice(0, 5)
        .map((view) => `#${view.definition.rotationNumber} ${view.definition.title}`),
      intent,
    };
  }
}
