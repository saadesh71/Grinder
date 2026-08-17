import type { Problem } from '../models/problem';
import type { RotationDefinition, RotationItem } from '../models/rotation';
import { buildView, deriveStatus } from './rotation-status';

function item(overrides: Partial<RotationItem> = {}): RotationItem {
  return {
    id: 'item-1',
    planId: 'plan-1',
    rotationNumber: 1,
    track: 'DSA',
    title: 'Arrays & Hashing',
    status: 'not_started',
    chapterRead: false,
    readingNotes: null,
    completedAt: null,
    neededHelp: false,
    review: null,
    ...overrides,
  };
}

function definition(overrides: Partial<RotationDefinition> = {}): RotationDefinition {
  return {
    rotationNumber: 1,
    track: 'DSA',
    kind: 'foundation',
    title: 'Arrays & Hashing',
    sources: [],
    grokkingChapter: 5,
    problemSet: 1,
    ...overrides,
  };
}

function problems(solvedFlags: readonly boolean[]): Problem[] {
  return solvedFlags.map((solved, index) => ({
    id: `p${index}`,
    rotationItemId: 'item-1',
    slug: `slug-${index}`,
    title: `Problem ${index}`,
    url: 'https://leetcode.com/problems/two-sum/',
    difficulty: 'easy' as const,
    solved,
    neededHelp: false,
    review: null,
  }));
}

describe('deriveStatus — DSA with a chapter', () => {
  it('is not started with nothing ticked', () => {
    expect(deriveStatus(item(), definition(), problems([false, false]))).toBe('not_started');
  });

  it('is in progress once the chapter is read', () => {
    expect(deriveStatus(item({ chapterRead: true }), definition(), problems([false, false]))).toBe(
      'in_progress',
    );
  });

  it('is in progress once a problem is solved', () => {
    expect(deriveStatus(item(), definition(), problems([true, false]))).toBe('in_progress');
  });

  it('is NOT complete when every problem is solved but the chapter is unread', () => {
    expect(deriveStatus(item(), definition(), problems([true, true]))).toBe('in_progress');
  });

  it('is complete only when the chapter is read and all problems are solved', () => {
    expect(deriveStatus(item({ chapterRead: true }), definition(), problems([true, true]))).toBe(
      'completed',
    );
  });
});

describe('deriveStatus — DSA without a chapter', () => {
  const noChapter = definition({ grokkingChapter: undefined, problemSet: 3 });

  it('completes on the problem set alone', () => {
    expect(deriveStatus(item(), noChapter, problems([true, true]))).toBe('completed');
  });

  it('ignores a stray chapterRead flag when there is no chapter', () => {
    expect(deriveStatus(item({ chapterRead: true }), noChapter, problems([false]))).toBe(
      'not_started',
    );
  });
});

describe('deriveStatus — HLD and LLD', () => {
  it('trusts the stored status', () => {
    const hld = definition({ track: 'HLD', grokkingChapter: undefined, problemSet: undefined });
    expect(deriveStatus(item({ track: 'HLD', status: 'completed' }), hld, [])).toBe('completed');
    expect(deriveStatus(item({ track: 'HLD', status: 'not_started' }), hld, [])).toBe('not_started');
  });
});

describe('buildView progress', () => {
  it('counts the chapter as one unit alongside the problems', () => {
    const view = buildView(item({ chapterRead: true }), definition(), problems([true, false, false]));
    // 1 chapter + 1 solved out of 1 chapter + 3 problems
    expect(view.progress).toBeCloseTo(2 / 4);
    expect(view.solvedCount).toBe(1);
    expect(view.problemCount).toBe(3);
  });

  it('never reports a full bar while the reading is outstanding', () => {
    const view = buildView(item(), definition(), problems([true, true]));
    expect(view.progress).toBeLessThan(1);
    expect(view.status).toBe('in_progress');
  });

  it('reports a full bar for a completed HLD item with no sub-parts', () => {
    const hld = definition({ track: 'HLD', grokkingChapter: undefined, problemSet: undefined });
    const view = buildView(item({ track: 'HLD', status: 'completed' }), hld, []);
    expect(view.progress).toBe(1);
  });
});
