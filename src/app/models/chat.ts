export type ChatRole = 'user' | 'assistant';

export interface ChatMessage {
  readonly id: string;
  readonly role: ChatRole;
  readonly content: string;
  readonly createdAt: string;
  /** True while assistant tokens are still streaming in. */
  readonly pending?: boolean;
  readonly error?: string;
}

/** The three jobs the coach is built for, per PLAN.md. */
export type CoachIntent = 'revision' | 'new_topic' | 'pace';
