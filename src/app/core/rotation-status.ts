import type { Problem } from '../models/problem';
import type { ItemStatus, RotationDefinition, RotationItem } from '../models/rotation';

/** A rotation item joined to its static definition and its problems. */
export interface RotationItemView {
  readonly item: RotationItem;
  readonly definition: RotationDefinition;
  readonly problems: readonly Problem[];
  readonly hasChapter: boolean;
  readonly chapterDone: boolean;
  readonly solvedCount: number;
  readonly problemCount: number;
  readonly status: ItemStatus;
  /** 0..1, for progress bars. */
  readonly progress: number;
}

/**
 * DSA items are done when both sub-checkboxes are done: the Grokking chapter
 * is read *and* every problem is solved. Patterns with no chapter in PLAN.md
 * (Sliding Window, Stack, Linked List, Heap, 2D DP, Intervals) complete on
 * the problem set alone rather than on a checkbox that means nothing.
 *
 * HLD and LLD items have no sub-parts, so their stored status is authoritative.
 */
export function deriveStatus(
  item: RotationItem,
  definition: RotationDefinition,
  problems: readonly Problem[],
): ItemStatus {
  if (definition.track !== 'DSA') {
    return item.status;
  }

  const hasChapter = definition.grokkingChapter !== undefined;
  const chapterDone = !hasChapter || item.chapterRead;
  const solved = problems.filter((problem) => problem.solved).length;

  if (chapterDone && problems.length > 0 && solved === problems.length) {
    return 'completed';
  }
  if (solved > 0 || (hasChapter && item.chapterRead)) {
    return 'in_progress';
  }
  return 'not_started';
}

export function buildView(
  item: RotationItem,
  definition: RotationDefinition,
  problems: readonly Problem[],
): RotationItemView {
  const hasChapter = definition.grokkingChapter !== undefined;
  const solvedCount = problems.filter((problem) => problem.solved).length;
  const status = deriveStatus(item, definition, problems);

  // The chapter counts as one unit of work alongside the problems, so a DSA
  // card does not read as 100% while the reading is still outstanding.
  const totalUnits = problems.length + (hasChapter ? 1 : 0);
  const doneUnits = solvedCount + (hasChapter && item.chapterRead ? 1 : 0);

  return {
    item,
    definition,
    problems,
    hasChapter,
    chapterDone: hasChapter ? item.chapterRead : true,
    solvedCount,
    problemCount: problems.length,
    status,
    progress:
      totalUnits > 0 ? doneUnits / totalUnits : status === 'completed' ? 1 : 0,
  };
}
