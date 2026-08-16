import type { Problem } from '../models/problem';
import type { RotationItemView } from './rotation-status';

export interface ColdResolvePick {
  readonly problem: Problem;
  readonly fromItemTitle: string;
  readonly fromRotationNumber: number;
}

/**
 * PLAN.md's spaced-repetition rule: "Every time you return to DSA after an
 * HLD/LLD detour, spend 10 minutes re-solving one problem from the *previous*
 * DSA pattern cold."
 *
 * Picks from the nearest completed DSA pattern below the current position,
 * preferring problems that needed help and have not yet been re-solved cold —
 * those are the ones most likely to have not stuck.
 */
export function pickColdResolve(
  views: readonly RotationItemView[],
  currentRotationNumber: number,
  random: () => number = Math.random,
): ColdResolvePick | null {
  const candidates = views
    .filter(
      (view) =>
        view.definition.track === 'DSA' &&
        view.definition.rotationNumber < currentRotationNumber &&
        view.status === 'completed',
    )
    .sort((a, b) => b.definition.rotationNumber - a.definition.rotationNumber);

  for (const view of candidates) {
    const problem = choose(view.problems, random);
    if (problem) {
      return {
        problem,
        fromItemTitle: view.definition.title,
        fromRotationNumber: view.definition.rotationNumber,
      };
    }
  }

  return null;
}

function choose(problems: readonly Problem[], random: () => number): Problem | null {
  const tiers = [
    problems.filter((p) => p.neededHelp && !p.coldSolved),
    problems.filter((p) => !p.coldSolved),
    problems,
  ];

  for (const tier of tiers) {
    if (tier.length > 0) {
      return tier[Math.floor(random() * tier.length)];
    }
  }
  return null;
}
