import type { Problem } from '../models/problem';
import { pickColdResolve } from './cold-resolve';
import type { RotationItemView } from './rotation-status';

function problem(id: string, overrides: Partial<Problem> = {}): Problem {
  return {
    id,
    rotationItemId: 'item',
    slug: id,
    title: id,
    url: 'https://leetcode.com/problems/two-sum/',
    difficulty: 'easy',
    solved: true,
    neededHelp: false,
    coldSolved: false,
    ...overrides,
  };
}

function view(
  rotationNumber: number,
  track: 'DSA' | 'HLD' | 'LLD',
  status: 'completed' | 'not_started',
  problems: Problem[] = [],
): RotationItemView {
  return {
    item: {
      id: `item-${rotationNumber}`,
      planId: 'plan',
      rotationNumber,
      track,
      title: `Item ${rotationNumber}`,
      status,
      chapterRead: true,
      readingNotes: null,
      completedAt: null,
    },
    definition: {
      rotationNumber,
      track,
      kind: 'foundation',
      title: `Item ${rotationNumber}`,
      sources: [],
    },
    problems,
    hasChapter: false,
    chapterDone: true,
    solvedCount: problems.filter((p) => p.solved).length,
    problemCount: problems.length,
    status,
    progress: status === 'completed' ? 1 : 0,
  };
}

const first = () => 0; // always take the first candidate, for determinism

describe('pickColdResolve', () => {
  it('returns null when no DSA pattern has been completed yet', () => {
    const views = [view(1, 'DSA', 'not_started', [problem('a')]), view(2, 'HLD', 'not_started')];
    expect(pickColdResolve(views, 1, first)).toBeNull();
  });

  it('picks from the nearest completed DSA pattern below the current position', () => {
    const views = [
      view(1, 'DSA', 'completed', [problem('old')]),
      view(4, 'DSA', 'completed', [problem('recent')]),
      view(5, 'HLD', 'not_started'),
      view(7, 'DSA', 'not_started', [problem('future')]),
    ];

    const pick = pickColdResolve(views, 7, first);
    expect(pick?.problem.id).toBe('recent');
    expect(pick?.fromRotationNumber).toBe(4);
  });

  it('never picks from a pattern at or above the current position', () => {
    const views = [
      view(1, 'DSA', 'completed', [problem('past')]),
      view(4, 'DSA', 'completed', [problem('current')]),
    ];
    expect(pickColdResolve(views, 4, first)?.problem.id).toBe('past');
  });

  it('ignores completed HLD and LLD items', () => {
    const views = [
      view(1, 'DSA', 'completed', [problem('dsa')]),
      view(3, 'LLD', 'completed'),
      view(5, 'HLD', 'completed'),
    ];
    expect(pickColdResolve(views, 7, first)?.problem.id).toBe('dsa');
  });

  it('prefers a problem that needed help and has not been re-solved cold', () => {
    const views = [
      view(1, 'DSA', 'completed', [
        problem('clean'),
        problem('struggled', { neededHelp: true }),
        problem('already-redone', { neededHelp: true, coldSolved: true }),
      ]),
    ];
    expect(pickColdResolve(views, 4, first)?.problem.id).toBe('struggled');
  });

  it('falls back to any not-yet-cold-solved problem when none needed help', () => {
    const views = [
      view(1, 'DSA', 'completed', [
        problem('done-cold', { coldSolved: true }),
        problem('fresh'),
      ]),
    ];
    expect(pickColdResolve(views, 4, first)?.problem.id).toBe('fresh');
  });

  it('falls back to repeating a problem once everything has been re-solved', () => {
    const views = [
      view(1, 'DSA', 'completed', [problem('only', { coldSolved: true })]),
    ];
    expect(pickColdResolve(views, 4, first)?.problem.id).toBe('only');
  });

  it('skips a completed pattern that somehow has no problems', () => {
    const views = [
      view(1, 'DSA', 'completed', [problem('usable')]),
      view(4, 'DSA', 'completed', []),
    ];
    expect(pickColdResolve(views, 7, first)?.fromRotationNumber).toBe(1);
  });
});
