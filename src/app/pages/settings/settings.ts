import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

import type { PlanName } from '../../models/plan';
import { Auth } from '../../core/auth/auth.service';
import { PlanStore } from '../../core/state/plan.store';
import { ProgressStore } from '../../core/state/progress.store';
import { Supabase } from '../../core/supabase.client';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.html',
  styleUrl: './settings.css',
})
export class Settings {
  private readonly planStore = inject(PlanStore);
  private readonly progress = inject(ProgressStore);
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);

  protected readonly cloudEnabled = inject(Supabase).enabled;
  protected readonly email = this.auth.email;
  protected readonly plans = this.planStore.plans;
  protected readonly activePlan = this.planStore.activePlan;
  protected readonly completedCount = this.progress.completedCount;
  protected readonly totalCount = this.progress.totalCount;
  protected readonly confirmingReset = signal(false);

  protected readonly activeName = computed(() => this.activePlan()?.planName ?? 'senior');

  protected onPlanChange(value: string): void {
    void this.progress.switchPlan(value as PlanName);
  }

  protected confirmReset(): void {
    this.confirmingReset.set(true);
  }

  protected cancelReset(): void {
    this.confirmingReset.set(false);
  }

  protected async doReset(): Promise<void> {
    await this.progress.resetActivePlan();
    this.confirmingReset.set(false);
  }

  protected async signOut(): Promise<void> {
    await this.auth.signOut();
    await this.router.navigateByUrl('/login');
  }
}
