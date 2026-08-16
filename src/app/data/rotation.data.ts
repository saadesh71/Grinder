import type { RotationDefinition, Source } from '../models/rotation';

/* ---------- Shared sources ----------
   Only links that appear in PLAN.md, or that follow a site's documented URL
   scheme, are used here. Deep links are not invented for topics where the
   spec only names the repo. */

const SDP: Source = {
  label: 'system-design-primer',
  url: 'https://github.com/donnemartin/system-design-primer',
};
const BBG: Source = { label: 'ByteByteGo', url: 'https://bytebytego.com' };
const KPS: Source = {
  label: 'karanpratapsingh/system-design',
  url: 'https://github.com/karanpratapsingh/system-design',
};
const ALLD: Source = {
  label: 'awesome-low-level-design',
  url: 'https://github.com/ashishps1/awesome-low-level-design',
};

/** ByteByteGo first for visual intuition, then the primer for depth. */
const HLD_SOURCES: readonly Source[] = [BBG, SDP, KPS];

/** Read the pattern, look at the C# example, then type it from a blank file. */
function pattern(slug: string): readonly Source[] {
  return [
    { label: 'Refactoring Guru', url: `https://refactoring.guru/design-patterns/${slug}` },
    { label: 'C# example', url: `https://refactoring.guru/design-patterns/${slug}/csharp/example` },
  ];
}

/**
 * The full rotation from PLAN.md, items 1 through 44.
 *
 * Shape check: 15 DSA (each mapped 1:1 onto a problem set, in order),
 * 12 HLD foundations, 9 LLD foundations, 4 applied HLD, 4 applied LLD.
 */
export const ROTATION: readonly RotationDefinition[] = [
  {
    rotationNumber: 1,
    track: 'DSA',
    kind: 'foundation',
    title: 'Arrays & Hashing',
    grokkingChapter: 5,
    problemSet: 1,
    sources: [],
  },
  {
    rotationNumber: 2,
    track: 'HLD',
    kind: 'foundation',
    title: 'Scalability & CAP theorem',
    sources: HLD_SOURCES,
  },
  {
    rotationNumber: 3,
    track: 'LLD',
    kind: 'foundation',
    title: 'Strategy pattern',
    sources: pattern('strategy'),
  },
  {
    rotationNumber: 4,
    track: 'DSA',
    kind: 'foundation',
    title: 'Two Pointers',
    grokkingChapter: 2,
    problemSet: 2,
    sources: [],
  },
  {
    rotationNumber: 5,
    track: 'HLD',
    kind: 'foundation',
    title: 'DNS & Load Balancers',
    sources: HLD_SOURCES,
  },
  {
    rotationNumber: 6,
    track: 'LLD',
    kind: 'foundation',
    title: 'Factory pattern',
    sources: pattern('factory-method'),
  },
  {
    rotationNumber: 7,
    track: 'DSA',
    kind: 'foundation',
    title: 'Sliding Window',
    problemSet: 3,
    sources: [],
  },
  { rotationNumber: 8, track: 'HLD', kind: 'foundation', title: 'Caching', sources: HLD_SOURCES },
  {
    rotationNumber: 9,
    track: 'LLD',
    kind: 'foundation',
    title: 'Singleton pattern',
    sources: pattern('singleton'),
  },
  { rotationNumber: 10, track: 'DSA', kind: 'foundation', title: 'Stack', problemSet: 4, sources: [] },
  {
    rotationNumber: 11,
    track: 'HLD',
    kind: 'foundation',
    title: 'SQL vs NoSQL & Replication',
    sources: HLD_SOURCES,
  },
  {
    rotationNumber: 12,
    track: 'LLD',
    kind: 'foundation',
    title: 'Observer pattern',
    sources: pattern('observer'),
  },
  {
    rotationNumber: 13,
    track: 'DSA',
    kind: 'foundation',
    title: 'Binary Search',
    grokkingChapter: 1,
    problemSet: 5,
    sources: [],
  },
  { rotationNumber: 14, track: 'HLD', kind: 'foundation', title: 'Sharding', sources: HLD_SOURCES },
  {
    rotationNumber: 15,
    track: 'LLD',
    kind: 'foundation',
    title: 'Decorator pattern',
    sources: pattern('decorator'),
  },
  {
    rotationNumber: 16,
    track: 'DSA',
    kind: 'foundation',
    title: 'Linked List',
    problemSet: 6,
    sources: [],
  },
  {
    rotationNumber: 17,
    track: 'HLD',
    kind: 'foundation',
    title: 'Message Queues',
    sources: HLD_SOURCES,
  },
  {
    rotationNumber: 18,
    track: 'LLD',
    kind: 'foundation',
    title: 'Adapter pattern',
    sources: pattern('adapter'),
  },
  {
    rotationNumber: 19,
    track: 'DSA',
    kind: 'foundation',
    title: 'Trees',
    grokkingChapter: [7, 8],
    problemSet: 7,
    sources: [],
  },
  {
    rotationNumber: 20,
    track: 'HLD',
    kind: 'foundation',
    title: 'Consistent Hashing',
    sources: HLD_SOURCES,
  },
  {
    rotationNumber: 21,
    track: 'LLD',
    kind: 'foundation',
    title: 'Builder pattern',
    sources: pattern('builder'),
  },
  {
    rotationNumber: 22,
    track: 'DSA',
    kind: 'foundation',
    title: 'Heap / Priority Queue',
    problemSet: 8,
    sources: [],
  },
  {
    rotationNumber: 23,
    track: 'HLD',
    kind: 'foundation',
    title: 'API Design & REST best practices',
    sources: HLD_SOURCES,
  },
  {
    rotationNumber: 24,
    track: 'LLD',
    kind: 'foundation',
    title: 'SOLID principles review',
    sources: [
      ALLD,
      { label: 'Refactoring Guru — design patterns', url: 'https://refactoring.guru/design-patterns' },
    ],
  },
  {
    rotationNumber: 25,
    track: 'DSA',
    kind: 'foundation',
    title: 'Backtracking / Recursion',
    grokkingChapter: 3,
    problemSet: 9,
    sources: [],
  },
  {
    rotationNumber: 26,
    track: 'HLD',
    kind: 'foundation',
    title: 'Microservices vs monolith / domain-driven design',
    sources: HLD_SOURCES,
  },
  {
    rotationNumber: 27,
    track: 'LLD',
    kind: 'foundation',
    title: 'Repository / Unit of Work pattern',
    sources: [ALLD],
  },
  {
    rotationNumber: 28,
    track: 'DSA',
    kind: 'foundation',
    title: 'Graphs — BFS/DFS',
    grokkingChapter: 6,
    problemSet: 10,
    sources: [],
  },
  {
    rotationNumber: 29,
    track: 'HLD',
    kind: 'foundation',
    title: 'Distributed transactions & eventual consistency (DDIA review)',
    sources: HLD_SOURCES,
  },
  {
    rotationNumber: 30,
    track: 'HLD',
    kind: 'foundation',
    title: 'Circuit breakers, retries, resilience patterns',
    sources: HLD_SOURCES,
  },
  {
    rotationNumber: 31,
    track: 'DSA',
    kind: 'foundation',
    title: 'Graphs — Dijkstra',
    grokkingChapter: 9,
    problemSet: 11,
    sources: [],
  },
  {
    rotationNumber: 32,
    track: 'HLD',
    kind: 'foundation',
    title: 'Rate limiting as architecture concept',
    sources: HLD_SOURCES,
  },
  {
    rotationNumber: 33,
    track: 'DSA',
    kind: 'foundation',
    title: 'Greedy',
    grokkingChapter: 10,
    problemSet: 12,
    sources: [],
  },
  {
    rotationNumber: 34,
    track: 'HLD',
    kind: 'applied',
    title: 'Design a URL Shortener',
    sources: [SDP, BBG],
  },
  { rotationNumber: 35, track: 'LLD', kind: 'applied', title: 'Parking Lot', sources: [ALLD] },
  {
    rotationNumber: 36,
    track: 'DSA',
    kind: 'foundation',
    title: '1D Dynamic Programming',
    grokkingChapter: 11,
    problemSet: 13,
    sources: [],
  },
  { rotationNumber: 37, track: 'HLD', kind: 'applied', title: 'Design Twitter', sources: [SDP, BBG] },
  { rotationNumber: 38, track: 'LLD', kind: 'applied', title: 'Elevator System', sources: [ALLD] },
  {
    rotationNumber: 39,
    track: 'DSA',
    kind: 'foundation',
    title: '2D Dynamic Programming',
    problemSet: 14,
    sources: [],
  },
  {
    rotationNumber: 40,
    track: 'HLD',
    kind: 'applied',
    title: 'Design a Chat System',
    sources: [SDP, BBG],
  },
  { rotationNumber: 41, track: 'LLD', kind: 'applied', title: 'Rate Limiter', sources: [ALLD] },
  {
    rotationNumber: 42,
    track: 'DSA',
    kind: 'foundation',
    title: 'Intervals',
    problemSet: 15,
    sources: [],
  },
  {
    rotationNumber: 43,
    track: 'HLD',
    kind: 'applied',
    title: 'Design Instagram',
    sources: [SDP, BBG],
  },
  { rotationNumber: 44, track: 'LLD', kind: 'applied', title: 'LRU Cache', sources: [ALLD] },
];

export const ROTATION_BY_NUMBER: ReadonlyMap<number, RotationDefinition> = new Map(
  ROTATION.map((item) => [item.rotationNumber, item]),
);

/** After #44 the plan moves to mock-interview mode. */
export const MOCK_INTERVIEW_PHASE = {
  title: 'Mock Interview Mode',
  description: 'DSA + HLD + LLD in one session, simulating a real interview loop.',
} as const;
