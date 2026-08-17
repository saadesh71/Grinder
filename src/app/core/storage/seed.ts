import { PROBLEM_SETS } from '../../data/problem-sets.data';
import { ROTATION } from '../../data/rotation.data';
import { STAR_STORY_TITLES } from '../../data/star-stories.data';
import type { Plan, PlanName } from '../../models/plan';
import { problemUrl, type Problem } from '../../models/problem';
import type { RotationItem } from '../../models/rotation';
import type { StarStory } from '../../models/star-story';

export const PLAN_DEFINITIONS: readonly { name: PlanName; label: string }[] = [
  { name: 'senior', label: 'Senior Developer Plan' },
  { name: 'test', label: 'Test Plan' },
];

export function newId(): string {
  return crypto.randomUUID();
}

export function seedPlans(): Plan[] {
  return PLAN_DEFINITIONS.map((definition, index) => ({
    id: newId(),
    planName: definition.name,
    label: definition.label,
    isActive: index === 0,
    streakCount: 0,
    lastActiveDate: null,
  }));
}

/**
 * Builds the 44 rotation rows and their problems for one plan.
 * Both adapters use this, so local and Supabase seeds stay identical.
 */
export function seedRotation(planId: string): {
  rotationItems: RotationItem[];
  problems: Problem[];
} {
  const rotationItems: RotationItem[] = [];
  const problems: Problem[] = [];

  for (const definition of ROTATION) {
    const itemId = newId();

    rotationItems.push({
      id: itemId,
      planId,
      rotationNumber: definition.rotationNumber,
      track: definition.track,
      title: definition.title,
      status: 'not_started',
      chapterRead: false,
      readingNotes: null,
      completedAt: null,
      neededHelp: false,
      review: null,
    });

    if (definition.problemSet === undefined) continue;

    for (const problem of PROBLEM_SETS[definition.problemSet] ?? []) {
      problems.push({
        id: newId(),
        rotationItemId: itemId,
        slug: problem.slug,
        title: problem.title,
        url: problemUrl(problem.slug),
        difficulty: problem.difficulty,
        solved: false,
        neededHelp: false,
        review: null,
      });
    }
  }

  return { rotationItems, problems };
}

export function seedStarStories(planId: string): StarStory[] {
  return STAR_STORY_TITLES.map((title) => ({
    id: newId(),
    planId,
    title,
    status: 'not_written' as const,
    notes: '',
  }));
}
