/**
 * Two plans, fully separate data. 'test' is a sandbox for trying the app out
 * without polluting the real run.
 */
export type PlanName = 'senior' | 'test';

export interface Plan {
  readonly id: string;
  readonly planName: PlanName;
  readonly label: string;
  readonly isActive: boolean;
  /** Days shown up, not problems solved. */
  readonly streakCount: number;
  /** ISO date, YYYY-MM-DD, in the user's local timezone. */
  readonly lastActiveDate: string | null;
}
