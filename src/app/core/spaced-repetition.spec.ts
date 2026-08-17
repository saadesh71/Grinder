import {
  isDue,
  recordReviewResult,
  REVIEW_INTERVALS,
  selectDueQueue,
  startReview,
  type DueEntry,
  type ReviewState,
} from './spaced-repetition';

describe('startReview', () => {
  it('starts on the normal track at Day 3 when nothing went wrong', () => {
    const state = startReview(false, '2026-03-10');
    expect(state).toEqual({
      track: 'normal',
      stage: 0,
      nextReviewDate: '2026-03-13',
      graduated: false,
    });
  });

  it('starts on the accelerated track at Day 1 when it needed help', () => {
    const state = startReview(true, '2026-03-10');
    expect(state).toEqual({
      track: 'accelerated',
      stage: 0,
      nextReviewDate: '2026-03-11',
      graduated: false,
    });
  });
});

describe('recordReviewResult — normal track', () => {
  it('advances Day 3 -> Day 10 -> Day 30 -> graduated on three passes', () => {
    let state = startReview(false, '2026-01-01');
    expect(state.nextReviewDate).toBe('2026-01-04'); // Day 3

    state = recordReviewResult(state, true, '2026-01-04');
    expect(state).toEqual({
      track: 'normal',
      stage: 1,
      nextReviewDate: '2026-01-14', // +10
      graduated: false,
    });

    state = recordReviewResult(state, true, '2026-01-14');
    expect(state).toEqual({
      track: 'normal',
      stage: 2,
      nextReviewDate: '2026-02-13', // +30
      graduated: false,
    });

    state = recordReviewResult(state, true, '2026-02-13');
    expect(state.graduated).toBe(true);
    expect(state.nextReviewDate).toBeNull();
  });
});

describe('recordReviewResult — accelerated track', () => {
  it('advances Day 1 -> Day 4 -> Day 14 -> graduated on three passes', () => {
    let state = startReview(true, '2026-01-01');
    state = recordReviewResult(state, true, '2026-01-02');
    expect(state.nextReviewDate).toBe('2026-01-06'); // +4

    state = recordReviewResult(state, true, '2026-01-06');
    expect(state.nextReviewDate).toBe('2026-01-20'); // +14

    state = recordReviewResult(state, true, '2026-01-20');
    expect(state.graduated).toBe(true);
  });
});

describe('recordReviewResult — failure', () => {
  it('resets a normal-track item to accelerated Day 1, not normal Day 1', () => {
    const passed = recordReviewResult(startReview(false, '2026-01-01'), true, '2026-01-04');
    const failed = recordReviewResult(passed, false, '2026-01-14');
    expect(failed).toEqual({
      track: 'accelerated',
      stage: 0,
      nextReviewDate: '2026-01-15',
      graduated: false,
    });
  });

  it('keeps an already-accelerated item on accelerated after a fail', () => {
    const state = recordReviewResult(startReview(true, '2026-01-01'), false, '2026-01-01');
    expect(state.track).toBe('accelerated');
    expect(state.stage).toBe(0);
  });

  it('un-graduates nothing — failure is always reachable, never blocked by a stale graduated flag', () => {
    // Sanity: recordReviewResult never reads `graduated` on the input, so a
    // caller can't accidentally fail a graduated item into a broken state.
    const graduated: ReviewState = {
      track: 'normal',
      stage: 3,
      nextReviewDate: null,
      graduated: true,
    };
    const failed = recordReviewResult(graduated, false, '2026-01-01');
    expect(failed.graduated).toBe(false);
    expect(failed.nextReviewDate).toBe('2026-01-02');
  });
});

describe('isDue', () => {
  it('is false for undefined/null (never entered review)', () => {
    expect(isDue(undefined, '2026-01-01')).toBe(false);
    expect(isDue(null, '2026-01-01')).toBe(false);
  });

  it('is false for a graduated item even if nextReviewDate is somehow set', () => {
    expect(isDue({ track: 'normal', stage: 3, nextReviewDate: '2020-01-01', graduated: true }, '2026-01-01')).toBe(
      false,
    );
  });

  it('is true once today has reached the scheduled date, false before it', () => {
    const state: ReviewState = { track: 'normal', stage: 0, nextReviewDate: '2026-03-10', graduated: false };
    expect(isDue(state, '2026-03-09')).toBe(false);
    expect(isDue(state, '2026-03-10')).toBe(true);
    expect(isDue(state, '2026-03-15')).toBe(true); // overdue still counts as due
  });
});

describe('selectDueQueue', () => {
  const entry = (id: string, track: 'normal' | 'accelerated'): DueEntry<string> => ({
    entity: id,
    state: { track, stage: 0, nextReviewDate: '2026-01-01', graduated: false },
  });

  it('returns everything when at or under the cap', () => {
    const due = [entry('a', 'normal'), entry('b', 'accelerated')];
    expect(selectDueQueue(due, 3)).toHaveLength(2);
    expect(selectDueQueue(due, 2)).toHaveLength(2);
  });

  it('caps at the limit when over', () => {
    const due = [entry('a', 'normal'), entry('b', 'normal'), entry('c', 'normal'), entry('d', 'normal')];
    expect(selectDueQueue(due, 3)).toHaveLength(3);
  });

  it('never returns duplicates', () => {
    const due = Array.from({ length: 10 }, (_, i) => entry(`i${i}`, 'normal'));
    const picked = selectDueQueue(due, 3);
    expect(new Set(picked.map((p) => p.entity)).size).toBe(3);
  });

  it('weights accelerated items 3x with a deterministic random source', () => {
    // random() always returns 0 -> always picks the first (lowest cumulative
    // weight) candidate, so with an accelerated item first it's always chosen.
    const due = [entry('help', 'accelerated'), entry('easy1', 'normal'), entry('easy2', 'normal')];
    const picked = selectDueQueue(due, 1, () => 0);
    expect(picked[0].entity).toBe('help');
  });

  it('picking heavily favors accelerated items over many trials', () => {
    const due = [entry('help', 'accelerated'), entry('a', 'normal'), entry('b', 'normal'), entry('c', 'normal')];
    let helpPicked = 0;
    for (let i = 0; i < 500; i++) {
      const picked = selectDueQueue(due, 1, Math.random);
      if (picked[0].entity === 'help') helpPicked++;
    }
    // Weight 3 out of (3+1+1+1)=6 -> expected 50%. Assert it's well above the
    // 25% an unweighted pick would give, without pinning an exact number.
    expect(helpPicked / 500).toBeGreaterThan(0.35);
  });
});

describe('REVIEW_INTERVALS', () => {
  it('matches PLAN_v2.md exactly', () => {
    expect(REVIEW_INTERVALS.normal).toEqual([3, 10, 30]);
    expect(REVIEW_INTERVALS.accelerated).toEqual([1, 4, 14]);
  });
});
