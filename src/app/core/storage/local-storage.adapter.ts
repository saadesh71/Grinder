import { Service } from '@angular/core';

import type { Plan, PlanName } from '../../models/plan';
import type { Problem } from '../../models/problem';
import type { RevisionEntry } from '../../models/revision';
import type { RotationItem } from '../../models/rotation';
import type { StarStory } from '../../models/star-story';
import { advanceStreak } from '../streak';
import { newId, seedPlans, seedRotation, seedStarStories } from './seed';
import type {
  PlanSnapshot,
  ProblemPatch,
  RotationItemPatch,
  StarStoryPatch,
  StoragePort,
} from './storage.port';

const KEY_PREFIX = 'grinder';
const PLANS_KEY = `${KEY_PREFIX}:plans`;
const SCHEMA_KEY = `${KEY_PREFIX}:schema`;
const SCHEMA_VERSION = 1;

interface PlanData {
  rotationItems: RotationItem[];
  problems: Problem[];
  starStories: StarStory[];
  revisionQueue: RevisionEntry[];
}

function planKey(planId: string): string {
  return `${KEY_PREFIX}:plan:${planId}`;
}

/**
 * Browser-local implementation of StoragePort. Seeds itself from the static
 * data on first use and is the app's only persistence until Supabase lands.
 *
 * Writes are read-modify-write against localStorage rather than an in-memory
 * cache, so a second tab cannot silently overwrite the first.
 */
@Service({ autoProvided: false })
export class LocalStorageAdapter implements StoragePort {
  async listPlans(): Promise<readonly Plan[]> {
    return this.readPlans();
  }

  async getActivePlan(): Promise<Plan> {
    const plans = this.readPlans();
    return plans.find((plan) => plan.isActive) ?? plans[0];
  }

  async setActivePlan(planName: PlanName): Promise<Plan> {
    const plans = this.readPlans().map((plan) => ({
      ...plan,
      isActive: plan.planName === planName,
    }));
    this.writePlans(plans);
    return plans.find((plan) => plan.isActive)!;
  }

  async loadPlan(planId: string): Promise<PlanSnapshot> {
    const plan = this.requirePlan(planId);
    return { plan, ...this.readPlanData(planId) };
  }

  async updateRotationItem(id: string, patch: RotationItemPatch): Promise<RotationItem> {
    return this.mutate(id, 'rotationItems', patch);
  }

  async updateProblem(id: string, patch: ProblemPatch): Promise<Problem> {
    return this.mutate(id, 'problems', patch);
  }

  async updateStarStory(id: string, patch: StarStoryPatch): Promise<StarStory> {
    return this.mutate(id, 'starStories', patch);
  }

  async addToRevisionQueue(planId: string, rotationItemId: string): Promise<RevisionEntry> {
    const data = this.readPlanData(planId);
    const existing = data.revisionQueue.find((e) => e.rotationItemId === rotationItemId);
    if (existing) return existing;

    const entry: RevisionEntry = {
      id: newId(),
      planId,
      rotationItemId,
      addedAt: new Date().toISOString(),
    };
    data.revisionQueue = [...data.revisionQueue, entry];
    this.writePlanData(planId, data);
    return entry;
  }

  async removeFromRevisionQueue(id: string): Promise<void> {
    const planId = this.findPlanIdContaining((data) =>
      data.revisionQueue.some((entry) => entry.id === id),
    );
    if (!planId) return;

    const data = this.readPlanData(planId);
    data.revisionQueue = data.revisionQueue.filter((entry) => entry.id !== id);
    this.writePlanData(planId, data);
  }

  async recordActivity(planId: string, today: string): Promise<Plan> {
    const plans = this.readPlans();
    const index = plans.findIndex((plan) => plan.id === planId);
    if (index === -1) throw new Error(`Unknown plan: ${planId}`);

    const current = plans[index];
    const next = advanceStreak(
      { streakCount: current.streakCount, lastActiveDate: current.lastActiveDate },
      today,
    );
    const updated: Plan = { ...current, ...next };
    plans[index] = updated;
    this.writePlans(plans);
    return updated;
  }

  async resetPlan(planId: string): Promise<PlanSnapshot> {
    localStorage.removeItem(planKey(planId));
    const plans = this.readPlans().map((plan) =>
      plan.id === planId ? { ...plan, streakCount: 0, lastActiveDate: null } : plan,
    );
    this.writePlans(plans);
    return this.loadPlan(planId);
  }

  /* ---------- internals ---------- */

  private readPlans(): Plan[] {
    if (localStorage.getItem(SCHEMA_KEY) !== String(SCHEMA_VERSION)) {
      // No migration path to write yet — version 1 is the first shape.
      localStorage.setItem(SCHEMA_KEY, String(SCHEMA_VERSION));
    }

    const raw = localStorage.getItem(PLANS_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as Plan[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch {
        // Corrupt payload — fall through and re-seed rather than dead-end.
      }
    }

    const seeded = seedPlans();
    this.writePlans(seeded);
    return seeded;
  }

  private writePlans(plans: readonly Plan[]): void {
    localStorage.setItem(PLANS_KEY, JSON.stringify(plans));
  }

  private requirePlan(planId: string): Plan {
    const plan = this.readPlans().find((candidate) => candidate.id === planId);
    if (!plan) throw new Error(`Unknown plan: ${planId}`);
    return plan;
  }

  private readPlanData(planId: string): PlanData {
    const raw = localStorage.getItem(planKey(planId));
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as PlanData;
        if (parsed?.rotationItems?.length) return parsed;
      } catch {
        // Corrupt payload — re-seed.
      }
    }

    const { rotationItems, problems } = seedRotation(planId);
    const data: PlanData = {
      rotationItems,
      problems,
      starStories: seedStarStories(planId),
      revisionQueue: [],
    };
    this.writePlanData(planId, data);
    return data;
  }

  private writePlanData(planId: string, data: PlanData): void {
    localStorage.setItem(planKey(planId), JSON.stringify(data));
  }

  private findPlanIdContaining(predicate: (data: PlanData) => boolean): string | null {
    for (const plan of this.readPlans()) {
      if (predicate(this.readPlanData(plan.id))) return plan.id;
    }
    return null;
  }

  /** Patches one record in one collection, across whichever plan holds it. */
  private mutate<K extends 'rotationItems' | 'problems' | 'starStories'>(
    id: string,
    collection: K,
    patch: object,
  ): PlanData[K][number] {
    const planId = this.findPlanIdContaining((data) =>
      (data[collection] as { id: string }[]).some((record) => record.id === id),
    );
    if (!planId) throw new Error(`Unknown ${collection} record: ${id}`);

    const data = this.readPlanData(planId);
    const records = data[collection] as { id: string }[];
    const index = records.findIndex((record) => record.id === id);
    const updated = { ...records[index], ...patch };

    (data[collection] as unknown[]) = [
      ...records.slice(0, index),
      updated,
      ...records.slice(index + 1),
    ];
    this.writePlanData(planId, data);
    return updated as PlanData[K][number];
  }
}
