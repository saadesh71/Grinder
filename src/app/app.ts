import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';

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
  private readonly router = inject(Router);

  protected readonly plans = this.planStore.plans;
  protected readonly activePlan = this.planStore.activePlan;

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  /** The login page stands alone — no nav, no plan switcher. */
  protected readonly showChrome = computed(() => !this.url().startsWith('/login'));

  protected onPlanChange(value: string): void {
    void this.progress.switchPlan(value as PlanName);
  }
}
