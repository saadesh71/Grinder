import { computed, inject, signal, Service } from '@angular/core';

import type { Plan, PlanName } from '../../models/plan';
import { todayIso } from '../date';
import { STORAGE } from '../storage/storage.token';
import { displayedStreak } from '../streak';

/** Owns the plan list, which one is active, and the streak. */
@Service()
export class PlanStore {
  private readonly storage = inject(STORAGE);

  private readonly plansSignal = signal<readonly Plan[]>([]);
  private readonly activeIdSignal = signal<string | null>(null);

  readonly plans = this.plansSignal.asReadonly();

  readonly activePlan = computed<Plan | null>(() => {
    const id = this.activeIdSignal();
    return this.plansSignal().find((plan) => plan.id === id) ?? null;
  });

  /** Streak resets to 0 on screen once a day is missed, without a write. */
  readonly streak = computed(() => {
    const plan = this.activePlan();
    if (!plan) return 0;
    return displayedStreak(
      { streakCount: plan.streakCount, lastActiveDate: plan.lastActiveDate },
      todayIso(),
    );
  });

  readonly showedUpToday = computed(() => this.activePlan()?.lastActiveDate === todayIso());

  async load(): Promise<Plan> {
    const plans = await this.storage.listPlans();
    const active = await this.storage.getActivePlan();
    this.plansSignal.set(plans);
    this.activeIdSignal.set(active.id);
    return active;
  }

  async switchTo(planName: PlanName): Promise<Plan> {
    const active = await this.storage.setActivePlan(planName);
    this.plansSignal.set(await this.storage.listPlans());
    this.activeIdSignal.set(active.id);
    return active;
  }

  /**
   * Called on the first meaningful interaction of the day. Opening the app
   * does not count — showing up has to mean doing something.
   */
  async recordActivity(): Promise<void> {
    const plan = this.activePlan();
    if (!plan || plan.lastActiveDate === todayIso()) return;

    const updated = await this.storage.recordActivity(plan.id, todayIso());
    this.replace(updated);
  }

  private replace(plan: Plan): void {
    this.plansSignal.update((plans) =>
      plans.map((candidate) => (candidate.id === plan.id ? plan : candidate)),
    );
  }
}
