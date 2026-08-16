import type { ProblemDefinition } from '../models/problem';

/**
 * The 15 DSA problem sets from PLAN.md, "Full DSA Problem Sets Per Pattern".
 * Keys map 1:1 onto the 15 DSA rotation slots, in rotation order.
 *
 * Within each set, problems are listed easy -> medium -> hard, matching the
 * spec's "Always easy first, then medium" rule, so the UI can render them in
 * array order without sorting.
 */
export const PROBLEM_SETS: Readonly<Record<number, readonly ProblemDefinition[]>> = {
  // 1 — Arrays & Hashing
  1: [
    { slug: 'two-sum', title: 'Two Sum', difficulty: 'easy' },
    { slug: 'contains-duplicate', title: 'Contains Duplicate', difficulty: 'easy' },
    { slug: 'valid-anagram', title: 'Valid Anagram', difficulty: 'easy' },
    { slug: 'group-anagrams', title: 'Group Anagrams', difficulty: 'medium' },
    { slug: 'top-k-frequent-elements', title: 'Top K Frequent Elements', difficulty: 'medium' },
    {
      slug: 'product-of-array-except-self',
      title: 'Product of Array Except Self',
      difficulty: 'medium',
    },
    { slug: 'valid-sudoku', title: 'Valid Sudoku', difficulty: 'medium' },
    {
      slug: 'longest-consecutive-sequence',
      title: 'Longest Consecutive Sequence',
      difficulty: 'medium',
    },
  ],

  // 2 — Two Pointers
  2: [
    { slug: 'valid-palindrome', title: 'Valid Palindrome', difficulty: 'easy' },
    {
      slug: 'two-sum-ii-input-array-is-sorted',
      title: 'Two Sum II — Input Array Is Sorted',
      difficulty: 'medium',
    },
    { slug: '3sum', title: '3Sum', difficulty: 'medium' },
    { slug: 'container-with-most-water', title: 'Container With Most Water', difficulty: 'medium' },
    { slug: 'trapping-rain-water', title: 'Trapping Rain Water', difficulty: 'hard' },
  ],

  // 3 — Sliding Window
  3: [
    {
      slug: 'best-time-to-buy-and-sell-stock',
      title: 'Best Time to Buy and Sell Stock',
      difficulty: 'easy',
    },
    {
      slug: 'longest-substring-without-repeating-characters',
      title: 'Longest Substring Without Repeating Characters',
      difficulty: 'medium',
    },
    {
      slug: 'longest-repeating-character-replacement',
      title: 'Longest Repeating Character Replacement',
      difficulty: 'medium',
    },
    { slug: 'permutation-in-string', title: 'Permutation in String', difficulty: 'medium' },
    { slug: 'minimum-window-substring', title: 'Minimum Window Substring', difficulty: 'hard' },
    { slug: 'sliding-window-maximum', title: 'Sliding Window Maximum', difficulty: 'hard' },
  ],

  // 4 — Stack
  4: [
    { slug: 'valid-parentheses', title: 'Valid Parentheses', difficulty: 'easy' },
    { slug: 'min-stack', title: 'Min Stack', difficulty: 'medium' },
    {
      slug: 'evaluate-reverse-polish-notation',
      title: 'Evaluate Reverse Polish Notation',
      difficulty: 'medium',
    },
    { slug: 'generate-parentheses', title: 'Generate Parentheses', difficulty: 'medium' },
    { slug: 'daily-temperatures', title: 'Daily Temperatures', difficulty: 'medium' },
    { slug: 'car-fleet', title: 'Car Fleet', difficulty: 'medium' },
  ],

  // 5 — Binary Search
  5: [
    { slug: 'binary-search', title: 'Binary Search', difficulty: 'easy' },
    { slug: 'search-insert-position', title: 'Search Insert Position', difficulty: 'easy' },
    {
      slug: 'search-in-rotated-sorted-array',
      title: 'Search in Rotated Sorted Array',
      difficulty: 'medium',
    },
    {
      slug: 'find-minimum-in-rotated-sorted-array',
      title: 'Find Minimum in Rotated Sorted Array',
      difficulty: 'medium',
    },
    { slug: 'search-a-2d-matrix', title: 'Search a 2D Matrix', difficulty: 'medium' },
    { slug: 'koko-eating-bananas', title: 'Koko Eating Bananas', difficulty: 'medium' },
  ],

  // 6 — Linked List
  6: [
    { slug: 'reverse-linked-list', title: 'Reverse Linked List', difficulty: 'easy' },
    { slug: 'merge-two-sorted-lists', title: 'Merge Two Sorted Lists', difficulty: 'easy' },
    { slug: 'linked-list-cycle', title: 'Linked List Cycle', difficulty: 'easy' },
    { slug: 'reorder-list', title: 'Reorder List', difficulty: 'medium' },
    {
      slug: 'remove-nth-node-from-end-of-list',
      title: 'Remove Nth Node From End of List',
      difficulty: 'medium',
    },
    {
      slug: 'copy-list-with-random-pointer',
      title: 'Copy List with Random Pointer',
      difficulty: 'medium',
    },
    { slug: 'merge-k-sorted-lists', title: 'Merge k Sorted Lists', difficulty: 'hard' },
  ],

  // 7 — Trees
  7: [
    { slug: 'invert-binary-tree', title: 'Invert Binary Tree', difficulty: 'easy' },
    {
      slug: 'maximum-depth-of-binary-tree',
      title: 'Maximum Depth of Binary Tree',
      difficulty: 'easy',
    },
    { slug: 'diameter-of-binary-tree', title: 'Diameter of Binary Tree', difficulty: 'easy' },
    { slug: 'balanced-binary-tree', title: 'Balanced Binary Tree', difficulty: 'easy' },
    { slug: 'same-tree', title: 'Same Tree', difficulty: 'easy' },
    { slug: 'subtree-of-another-tree', title: 'Subtree of Another Tree', difficulty: 'easy' },
    {
      slug: 'lowest-common-ancestor-of-a-binary-search-tree',
      title: 'Lowest Common Ancestor of a BST',
      difficulty: 'medium',
    },
    {
      slug: 'binary-tree-level-order-traversal',
      title: 'Binary Tree Level Order Traversal',
      difficulty: 'medium',
    },
    {
      slug: 'validate-binary-search-tree',
      title: 'Validate Binary Search Tree',
      difficulty: 'medium',
    },
    {
      slug: 'kth-smallest-element-in-a-bst',
      title: 'Kth Smallest Element in a BST',
      difficulty: 'medium',
    },
  ],

  // 8 — Heap / Priority Queue
  8: [
    {
      slug: 'kth-largest-element-in-a-stream',
      title: 'Kth Largest Element in a Stream',
      difficulty: 'easy',
    },
    { slug: 'last-stone-weight', title: 'Last Stone Weight', difficulty: 'easy' },
    {
      slug: 'k-closest-points-to-origin',
      title: 'K Closest Points to Origin',
      difficulty: 'medium',
    },
    {
      slug: 'kth-largest-element-in-an-array',
      title: 'Kth Largest Element in an Array',
      difficulty: 'medium',
    },
    { slug: 'task-scheduler', title: 'Task Scheduler', difficulty: 'medium' },
    {
      slug: 'find-median-from-data-stream',
      title: 'Find Median from Data Stream',
      difficulty: 'hard',
    },
  ],

  // 9 — Backtracking / Recursion
  9: [
    { slug: 'subsets', title: 'Subsets', difficulty: 'medium' },
    { slug: 'combination-sum', title: 'Combination Sum', difficulty: 'medium' },
    { slug: 'permutations', title: 'Permutations', difficulty: 'medium' },
    { slug: 'word-search', title: 'Word Search', difficulty: 'medium' },
    { slug: 'palindrome-partitioning', title: 'Palindrome Partitioning', difficulty: 'medium' },
    {
      slug: 'letter-combinations-of-a-phone-number',
      title: 'Letter Combinations of a Phone Number',
      difficulty: 'medium',
    },
    { slug: 'n-queens', title: 'N-Queens', difficulty: 'hard' },
  ],

  // 10 — Graphs (BFS/DFS)
  10: [
    { slug: 'number-of-islands', title: 'Number of Islands', difficulty: 'medium' },
    { slug: 'clone-graph', title: 'Clone Graph', difficulty: 'medium' },
    { slug: 'max-area-of-island', title: 'Max Area of Island', difficulty: 'medium' },
    {
      slug: 'pacific-atlantic-water-flow',
      title: 'Pacific Atlantic Water Flow',
      difficulty: 'medium',
    },
    { slug: 'course-schedule', title: 'Course Schedule', difficulty: 'medium' },
    {
      slug: 'number-of-connected-components-in-an-undirected-graph',
      title: 'Number of Connected Components in an Undirected Graph',
      difficulty: 'medium',
    },
    { slug: 'word-ladder', title: 'Word Ladder', difficulty: 'hard' },
  ],

  // 11 — Graphs (Dijkstra)
  11: [
    { slug: 'network-delay-time', title: 'Network Delay Time', difficulty: 'medium' },
    {
      slug: 'cheapest-flights-within-k-stops',
      title: 'Cheapest Flights Within K Stops',
      difficulty: 'medium',
    },
    { slug: 'path-with-minimum-effort', title: 'Path With Minimum Effort', difficulty: 'medium' },
  ],

  // 12 — Greedy
  12: [
    { slug: 'maximum-subarray', title: 'Maximum Subarray', difficulty: 'medium' },
    { slug: 'jump-game', title: 'Jump Game', difficulty: 'medium' },
    { slug: 'jump-game-ii', title: 'Jump Game II', difficulty: 'medium' },
    { slug: 'gas-station', title: 'Gas Station', difficulty: 'medium' },
    { slug: 'partition-labels', title: 'Partition Labels', difficulty: 'medium' },
  ],

  // 13 — 1D Dynamic Programming
  13: [
    { slug: 'climbing-stairs', title: 'Climbing Stairs', difficulty: 'easy' },
    { slug: 'house-robber', title: 'House Robber', difficulty: 'medium' },
    { slug: 'house-robber-ii', title: 'House Robber II', difficulty: 'medium' },
    {
      slug: 'longest-palindromic-substring',
      title: 'Longest Palindromic Substring',
      difficulty: 'medium',
    },
    { slug: 'decode-ways', title: 'Decode Ways', difficulty: 'medium' },
    { slug: 'coin-change', title: 'Coin Change', difficulty: 'medium' },
    { slug: 'word-break', title: 'Word Break', difficulty: 'medium' },
    {
      slug: 'longest-increasing-subsequence',
      title: 'Longest Increasing Subsequence',
      difficulty: 'medium',
    },
  ],

  // 14 — 2D Dynamic Programming
  14: [
    { slug: 'unique-paths', title: 'Unique Paths', difficulty: 'medium' },
    {
      slug: 'longest-common-subsequence',
      title: 'Longest Common Subsequence',
      difficulty: 'medium',
    },
    { slug: 'coin-change-ii', title: 'Coin Change II', difficulty: 'medium' },
    { slug: 'target-sum', title: 'Target Sum', difficulty: 'medium' },
    { slug: 'edit-distance', title: 'Edit Distance', difficulty: 'medium' },
  ],

  // 15 — Intervals
  15: [
    { slug: 'insert-interval', title: 'Insert Interval', difficulty: 'medium' },
    { slug: 'merge-intervals', title: 'Merge Intervals', difficulty: 'medium' },
    {
      slug: 'non-overlapping-intervals',
      title: 'Non-overlapping Intervals',
      difficulty: 'medium',
    },
    { slug: 'meeting-rooms-ii', title: 'Meeting Rooms II', difficulty: 'medium' },
  ],
};

/** 93 across all 15 sets — used by the seeding sanity check. */
export const TOTAL_PROBLEM_COUNT = Object.values(PROBLEM_SETS).reduce(
  (sum, set) => sum + set.length,
  0,
);
