import { TOTAL_PROBLEM_COUNT } from '../../data/problem-sets.data';
import { LocalStorageAdapter } from './local-storage.adapter';

describe('LocalStorageAdapter', () => {
  let adapter: LocalStorageAdapter;

  beforeEach(() => {
    localStorage.clear();
    adapter = new LocalStorageAdapter();
  });

  it('seeds two plans with the senior plan active', async () => {
    const plans = await adapter.listPlans();
    expect(plans.map((plan) => plan.planName)).toEqual(['senior', 'test']);
    expect((await adapter.getActivePlan()).planName).toBe('senior');
  });

  it('seeds 44 rotation items, 93 problems, and 6 STAR stories', async () => {
    const plan = await adapter.getActivePlan();
    const snapshot = await adapter.loadPlan(plan.id);

    expect(snapshot.rotationItems.length).toBe(44);
    expect(snapshot.problems.length).toBe(TOTAL_PROBLEM_COUNT);
    expect(snapshot.starStories.length).toBe(6);
    expect(snapshot.revisionQueue.length).toBe(0);
  });

  it('attaches problems only to DSA items', async () => {
    const plan = await adapter.getActivePlan();
    const { rotationItems, problems } = await adapter.loadPlan(plan.id);

    const dsaIds = new Set(
      rotationItems.filter((item) => item.track === 'DSA').map((item) => item.id),
    );
    expect(problems.every((problem) => dsaIds.has(problem.rotationItemId))).toBe(true);
    expect(new Set(problems.map((p) => p.rotationItemId)).size).toBe(15);
  });

  it('keeps the two plans on completely separate data', async () => {
    const [senior, test] = await adapter.listPlans();
    const seniorData = await adapter.loadPlan(senior.id);
    const testData = await adapter.loadPlan(test.id);

    await adapter.updateProblem(seniorData.problems[0].id, { solved: true });

    const seniorAfter = await adapter.loadPlan(senior.id);
    const testAfter = await adapter.loadPlan(test.id);

    expect(seniorAfter.problems.find((p) => p.id === seniorData.problems[0].id)?.solved).toBe(true);
    expect(testAfter.problems.every((p) => !p.solved)).toBe(true);
    expect(testData.rotationItems[0].id).not.toBe(seniorData.rotationItems[0].id);
  });

  it('persists a problem update across adapter instances', async () => {
    const plan = await adapter.getActivePlan();
    const { problems } = await adapter.loadPlan(plan.id);
    await adapter.updateProblem(problems[0].id, { solved: true, neededHelp: true });

    const reopened = await new LocalStorageAdapter().loadPlan(plan.id);
    const problem = reopened.problems.find((p) => p.id === problems[0].id);
    expect(problem?.solved).toBe(true);
    expect(problem?.neededHelp).toBe(true);
  });

  it('switches the active plan', async () => {
    expect((await adapter.setActivePlan('test')).planName).toBe('test');
    expect((await adapter.getActivePlan()).planName).toBe('test');
  });

  it('advances the streak once per day', async () => {
    const plan = await adapter.getActivePlan();
    expect((await adapter.recordActivity(plan.id, '2026-03-10')).streakCount).toBe(1);
    expect((await adapter.recordActivity(plan.id, '2026-03-10')).streakCount).toBe(1);
    expect((await adapter.recordActivity(plan.id, '2026-03-11')).streakCount).toBe(2);
    expect((await adapter.recordActivity(plan.id, '2026-03-20')).streakCount).toBe(1);
  });

  it('does not queue the same item for revision twice', async () => {
    const plan = await adapter.getActivePlan();
    const { rotationItems } = await adapter.loadPlan(plan.id);

    const a = await adapter.addToRevisionQueue(plan.id, rotationItems[0].id);
    const b = await adapter.addToRevisionQueue(plan.id, rotationItems[0].id);
    expect(a.id).toBe(b.id);
    expect((await adapter.loadPlan(plan.id)).revisionQueue.length).toBe(1);

    await adapter.removeFromRevisionQueue(a.id);
    expect((await adapter.loadPlan(plan.id)).revisionQueue.length).toBe(0);
  });

  it('re-seeds a plan on reset and clears its streak', async () => {
    const plan = await adapter.getActivePlan();
    const { problems } = await adapter.loadPlan(plan.id);
    await adapter.updateProblem(problems[0].id, { solved: true });
    await adapter.recordActivity(plan.id, '2026-03-10');

    const reset = await adapter.resetPlan(plan.id);
    expect(reset.problems.every((p) => !p.solved)).toBe(true);
    expect(reset.problems.length).toBe(TOTAL_PROBLEM_COUNT);
    expect(reset.plan.streakCount).toBe(0);
    expect(reset.plan.lastActiveDate).toBeNull();
  });

  it('re-seeds rather than dying when the stored payload is corrupt', async () => {
    const plan = await adapter.getActivePlan();
    localStorage.setItem(`grinder:plan:${plan.id}`, '{not json');
    expect((await adapter.loadPlan(plan.id)).rotationItems.length).toBe(44);
  });
});
