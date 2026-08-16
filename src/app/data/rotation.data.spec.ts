import { PROBLEM_SETS, TOTAL_PROBLEM_COUNT } from './problem-sets.data';
import { ROTATION, ROTATION_BY_NUMBER } from './rotation.data';

describe('rotation data', () => {
  it('has all 44 slots, numbered 1..44 with no gaps', () => {
    expect(ROTATION.length).toBe(44);
    expect(ROTATION.map((item) => item.rotationNumber)).toEqual(
      Array.from({ length: 44 }, (_, i) => i + 1),
    );
  });

  it('decomposes exactly as PLAN.md describes', () => {
    const count = (track: string, kind: string) =>
      ROTATION.filter((item) => item.track === track && item.kind === kind).length;

    expect(count('DSA', 'foundation')).toBe(15);
    expect(count('HLD', 'foundation')).toBe(12);
    expect(count('LLD', 'foundation')).toBe(9);
    expect(count('HLD', 'applied')).toBe(4);
    expect(count('LLD', 'applied')).toBe(4);
  });

  it('maps the 15 DSA slots onto the 15 problem sets, in order', () => {
    const dsaSets = ROTATION.filter((item) => item.track === 'DSA').map((item) => item.problemSet);
    expect(dsaSets).toEqual(Array.from({ length: 15 }, (_, i) => i + 1));
  });

  it('gives a problem set to DSA items and to nothing else', () => {
    for (const item of ROTATION) {
      if (item.track === 'DSA') {
        expect(item.problemSet, `#${item.rotationNumber}`).toBeDefined();
      } else {
        expect(item.problemSet, `#${item.rotationNumber}`).toBeUndefined();
      }
    }
  });

  it('gives every non-DSA item at least one source to work from', () => {
    for (const item of ROTATION) {
      if (item.track === 'DSA') continue;
      expect(item.sources.length, `#${item.rotationNumber} ${item.title}`).toBeGreaterThan(0);
    }
  });

  it('indexes every item by number', () => {
    expect(ROTATION_BY_NUMBER.size).toBe(44);
    expect(ROTATION_BY_NUMBER.get(1)?.title).toBe('Arrays & Hashing');
    expect(ROTATION_BY_NUMBER.get(44)?.title).toBe('LRU Cache');
  });
});

describe('problem sets', () => {
  it('has 15 sets holding 93 problems in total', () => {
    expect(Object.keys(PROBLEM_SETS).length).toBe(15);
    expect(TOTAL_PROBLEM_COUNT).toBe(93);
  });

  it('has no duplicate slugs within a set', () => {
    for (const [key, set] of Object.entries(PROBLEM_SETS)) {
      const slugs = set.map((problem) => problem.slug);
      expect(new Set(slugs).size, `set ${key}`).toBe(slugs.length);
    }
  });

  it('orders each set easy -> medium -> hard', () => {
    const rank = { easy: 0, medium: 1, hard: 2 } as const;
    for (const [key, set] of Object.entries(PROBLEM_SETS)) {
      const ranks = set.map((problem) => rank[problem.difficulty]);
      expect([...ranks].sort((a, b) => a - b), `set ${key}`).toEqual(ranks);
    }
  });
});
