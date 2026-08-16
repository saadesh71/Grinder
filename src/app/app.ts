import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import type { PlanName } from './models/plan';
import { PlanStore } from './core/state/plan.store';
import { ProgressStore } from './core/state/progress.store';
import { BottomNav } from './ui/bottom-nav/bottom-nav';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, BottomNav],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly planStore = inject(PlanStore);
  private readonly progress = inject(ProgressStore);

  protected readonly plans = this.planStore.plans;
  protected readonly activePlan = this.planStore.activePlan;

  protected onPlanChange(value: string): void {
    void this.progress.switchPlan(value as PlanName);
  }
}
