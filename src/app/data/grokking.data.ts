/**
 * Grokking Algorithms chapter map, from PLAN.md.
 * Read the chapter in full before touching the problem set — that is the
 * first of the two DSA sub-checkboxes.
 */
export interface GrokkingChapter {
  readonly number: number;
  readonly title: string;
}

export const GROKKING_CHAPTERS: Readonly<Record<number, GrokkingChapter>> = {
  1: { number: 1, title: 'Introduction to Algorithms (Binary Search, Big O)' },
  2: { number: 2, title: 'Selection Sort' },
  3: { number: 3, title: 'Recursion' },
  4: { number: 4, title: 'Quicksort (Divide & Conquer)' },
  5: { number: 5, title: 'Hash Tables' },
  6: { number: 6, title: 'Breadth-First Search' },
  7: { number: 7, title: 'Trees' },
  8: { number: 8, title: 'Balanced Trees' },
  9: { number: 9, title: "Dijkstra's Algorithm" },
  10: { number: 10, title: 'Greedy Algorithms' },
  11: { number: 11, title: 'Dynamic Programming' },
  12: { number: 12, title: 'K-Nearest Neighbours' },
  13: { number: 13, title: 'Where to Go Next' },
};

/** Human label for one or several chapters, e.g. "Ch 7-8". */
export function chapterLabel(chapters: number | readonly number[]): string {
  const list = typeof chapters === 'number' ? [chapters] : chapters;
  return list.length === 1 ? `Ch ${list[0]}` : `Ch ${list[0]}–${list[list.length - 1]}`;
}

export function chapterTitles(chapters: number | readonly number[]): string {
  const list = typeof chapters === 'number' ? [chapters] : chapters;
  return list
    .map((n) => GROKKING_CHAPTERS[n]?.title)
    .filter((t): t is string => Boolean(t))
    .join(' + ');
}
