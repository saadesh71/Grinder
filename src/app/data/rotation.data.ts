import type { RotationDefinition, Source } from '../models/rotation';

/* ---------- Shared sources ----------
   Per PLAN_v2.md: sources are chosen per topic, not the same two links reused
   everywhere. Order matters — first entry is primary, the rest supplementary.

   A few of PLAN_v2.md's sources named a specific ByteByteGo post/video or a
   specific Microsoft/Azure docs page by title, without a URL. Rather than
   guess a slug that might 404, those link to the correct root/hub page below
   and carry the specific title as the label — flagged inline with "(verify
   exact link)" so they're easy to find and swap once you have the real URL.
   Fowler's articles, the Azure Cloud Design Patterns catalog, and every
   GitHub repo link are URLs I'm confident about and used as given. */

const SDP: Source = {
  label: 'system-design-primer',
  url: 'https://github.com/donnemartin/system-design-primer',
};
const KPS: Source = {
  label: 'karanpratapsingh/system-design',
  url: 'https://github.com/karanpratapsingh/system-design',
};
const ALLD: Source = {
  label: 'awesome-low-level-design',
  url: 'https://github.com/ashishps1/awesome-low-level-design',
};

/** ByteByteGo post/video referenced by title in PLAN_v2.md — root link, verify exact URL. */
function bbg(title: string): Source {
  return { label: `ByteByteGo — "${title}" (verify exact link)`, url: 'https://bytebytego.com' };
}

/** A single Refactoring Guru pattern page — PLAN_v2.md cites just the one link per pattern. */
function pattern(slug: string): readonly Source[] {
  return [{ label: 'Refactoring Guru', url: `https://refactoring.guru/design-patterns/${slug}` }];
}

const FOWLER_MICROSERVICES: Source = {
  label: 'Martin Fowler — "Microservices"',
  url: 'https://martinfowler.com/articles/microservices.html',
};
const FOWLER_MONOLITH_FIRST: Source = {
  label: 'Martin Fowler — "MonolithFirst"',
  url: 'https://martinfowler.com/bliki/MonolithFirst.html',
};
const FOWLER_CIRCUIT_BREAKER: Source = {
  label: 'Martin Fowler — "CircuitBreaker"',
  url: 'https://martinfowler.com/bliki/CircuitBreaker.html',
};
const AZURE_RETRY: Source = {
  label: 'Azure Architecture Center — Retry pattern',
  url: 'https://learn.microsoft.com/en-us/azure/architecture/patterns/retry',
};
const AZURE_CIRCUIT_BREAKER: Source = {
  label: 'Azure Architecture Center — Circuit Breaker pattern',
  url: 'https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker',
};
const MS_API_GUIDELINES: Source = {
  label: 'Microsoft REST API Guidelines',
  url: 'https://github.com/microsoft/api-guidelines',
};
/** Landing page, not a specific SOLID deep-link — see file header note. */
const MS_DOTNET_ARCHITECTURE: Source = {
  label: 'Microsoft .NET Architecture Guides (verify exact page)',
  url: 'https://learn.microsoft.com/en-us/dotnet/architecture/',
};
/** Landing page, not a specific Repository-pattern deep-link — see file header note. */
const MS_EF_CORE_DOCS: Source = {
  label: 'Microsoft EF Core docs (verify exact page)',
  url: 'https://learn.microsoft.com/en-us/ef/core/',
};

/**
 * The full rotation — PLAN_v2.md, items 1 through 44. Supersedes the original
 * PLAN.md's generic per-track source lists with per-item curation.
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
    notes: 'Read Ch 5 fully before any problems.',
  },
  {
    rotationNumber: 2,
    track: 'HLD',
    kind: 'foundation',
    title: 'Scalability & CAP theorem',
    sources: [
      bbg('CAP Theorem Simplified'),
      { ...SDP, label: `${SDP.label} — scalability + consistency/availability sections` },
    ],
    notes: 'ByteByteGo first for visual intuition.',
  },
  {
    rotationNumber: 3,
    track: 'LLD',
    kind: 'foundation',
    title: 'Strategy pattern',
    sources: pattern('strategy'),
    notes: 'Read it, then type the C# example from a blank file.',
  },
  {
    rotationNumber: 4,
    track: 'DSA',
    kind: 'foundation',
    title: 'Two Pointers',
    grokkingChapter: 2,
    problemSet: 2,
    sources: [],
    notes: 'Ch 2 teaches the sorted-array intuition Two Pointers builds on. Read it fully first.',
  },
  {
    rotationNumber: 5,
    track: 'HLD',
    kind: 'foundation',
    title: 'DNS & Load Balancers',
    sources: [bbg('Load Balancing'), SDP],
  },
  {
    rotationNumber: 6,
    track: 'LLD',
    kind: 'foundation',
    title: 'Factory pattern',
    sources: pattern('factory-method'),
    notes: 'Covers Factory Method and Abstract Factory.',
  },
  {
    rotationNumber: 7,
    track: 'DSA',
    kind: 'foundation',
    title: 'Sliding Window',
    problemSet: 3,
    sources: [],
    notes: 'No Grokking chapter for this pattern — go straight to the problem set.',
  },
  {
    rotationNumber: 8,
    track: 'HLD',
    kind: 'foundation',
    title: 'Caching',
    sources: [bbg('A Crash Course in Caching'), SDP],
    notes:
      'ByteByteGo is stronger here — covers write-through, write-back, cache-aside, and eviction policies.',
  },
  {
    rotationNumber: 9,
    track: 'LLD',
    kind: 'foundation',
    title: 'Singleton pattern',
    sources: pattern('singleton'),
    notes: "Read the thread-safety section — that's the interview-relevant part for C#.",
  },
  {
    rotationNumber: 10,
    track: 'DSA',
    kind: 'foundation',
    title: 'Stack',
    problemSet: 4,
    sources: [],
    notes: 'No Grokking chapter for this pattern — go straight to the problem set.',
  },
  {
    rotationNumber: 11,
    track: 'HLD',
    kind: 'foundation',
    title: 'SQL vs NoSQL & Replication',
    sources: [
      { ...KPS, label: `${KPS.label} — replication section` },
      { ...SDP, label: `${SDP.label} — SQL vs NoSQL trade-offs` },
    ],
    notes: 'Split by subtopic strength — karanpratapsingh for replication, the primer for SQL/NoSQL.',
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
    notes: 'Read Ch 1 fully first.',
  },
  {
    rotationNumber: 14,
    track: 'HLD',
    kind: 'foundation',
    title: 'Sharding',
    sources: [bbg('Database Sharding'), SDP],
  },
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
    notes: 'No Grokking chapter for this pattern — go straight to the problem set.',
  },
  {
    rotationNumber: 17,
    track: 'HLD',
    kind: 'foundation',
    title: 'Message Queues',
    sources: [bbg('Message Queue'), { ...KPS, label: `${KPS.label} — async patterns` }],
    notes:
      'ByteByteGo covers Kafka-style vs RabbitMQ-style trade-offs at the right depth for mid-size interviews.',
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
    notes: 'Read BOTH chapters fully before starting any problems.',
  },
  {
    rotationNumber: 20,
    track: 'HLD',
    kind: 'foundation',
    title: 'Consistent Hashing',
    sources: [bbg('Consistent Hashing'), SDP],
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
    notes: 'No Grokking chapter for this pattern — go straight to the problem set.',
  },
  {
    rotationNumber: 23,
    track: 'HLD',
    kind: 'foundation',
    title: 'API Design & REST best practices',
    sources: [bbg('API Design'), MS_API_GUIDELINES],
    notes: "Microsoft's guidelines are directly relevant to your .NET background and target companies.",
  },
  {
    rotationNumber: 24,
    track: 'LLD',
    kind: 'foundation',
    title: 'SOLID principles review',
    sources: [
      MS_DOTNET_ARCHITECTURE,
      { label: 'Refactoring Guru — design patterns catalog', url: 'https://refactoring.guru/design-patterns' },
    ],
    notes: '.NET-flavored and interview-practical.',
  },
  {
    rotationNumber: 25,
    track: 'DSA',
    kind: 'foundation',
    title: 'Backtracking / Recursion',
    grokkingChapter: 3,
    problemSet: 9,
    sources: [],
    notes: 'Read Ch 3 fully first.',
  },
  {
    rotationNumber: 26,
    track: 'HLD',
    kind: 'foundation',
    title: 'Microservices vs monolith / domain-driven design',
    sources: [FOWLER_MICROSERVICES, FOWLER_MONOLITH_FIRST, bbg('Microservices vs Monolith')],
    notes:
      'Fowler gives the nuanced answer mid-size interviewers actually want — not "microservices always wins."',
  },
  {
    rotationNumber: 27,
    track: 'LLD',
    kind: 'foundation',
    title: 'Repository / Unit of Work pattern',
    sources: [
      { ...MS_EF_CORE_DOCS, label: `${MS_EF_CORE_DOCS.label} — Repository pattern` },
      { ...ALLD, label: `${ALLD.label} — implementation reference` },
    ],
    notes: 'Directly relevant to your EF Core background.',
  },
  {
    rotationNumber: 28,
    track: 'DSA',
    kind: 'foundation',
    title: 'Graphs — BFS/DFS',
    grokkingChapter: 6,
    problemSet: 10,
    sources: [],
    notes: 'Read Ch 6 fully first.',
  },
  {
    rotationNumber: 29,
    track: 'HLD',
    kind: 'foundation',
    title: 'Distributed transactions & eventual consistency (DDIA review)',
    sources: [{ ...SDP, label: `${SDP.label} — interview framing` }],
    notes:
      'Review your own DDIA Ch 7–9 notes first — you already have the depth, this just surfaces it for interviews.',
  },
  {
    rotationNumber: 30,
    track: 'HLD',
    kind: 'foundation',
    title: 'Circuit breakers, retries, resilience patterns',
    sources: [FOWLER_CIRCUIT_BREAKER, AZURE_RETRY, AZURE_CIRCUIT_BREAKER],
    notes: 'The Azure docs are directly relevant to your .NET/Azure stack.',
  },
  {
    rotationNumber: 31,
    track: 'DSA',
    kind: 'foundation',
    title: 'Graphs — Dijkstra',
    grokkingChapter: 9,
    problemSet: 11,
    sources: [],
    notes: 'Read Ch 9 fully first.',
  },
  {
    rotationNumber: 32,
    track: 'HLD',
    kind: 'foundation',
    title: 'Rate limiting as architecture concept',
    sources: [bbg('Rate Limiting'), { ...SDP, label: `${SDP.label} (supplementary)` }],
    notes:
      'Covers token bucket, leaky bucket, and sliding window. Architecture-level concept — distinct from the LLD Rate Limiter applied problem at #41.',
  },
  {
    rotationNumber: 33,
    track: 'DSA',
    kind: 'foundation',
    title: 'Greedy',
    grokkingChapter: 10,
    problemSet: 12,
    sources: [],
    notes: 'Read Ch 10 fully first.',
  },
  {
    rotationNumber: 34,
    track: 'HLD',
    kind: 'applied',
    title: 'Design a URL Shortener',
    sources: [{ ...SDP, label: `${SDP.label} write-up` }],
    notes:
      'Most thorough free treatment, with a component breakdown and trade-off discussion. Read fully → close everything → write your own design from scratch → compare.',
  },
  {
    rotationNumber: 35,
    track: 'LLD',
    kind: 'applied',
    title: 'Parking Lot',
    sources: [ALLD],
    notes: 'Study the write-up → close it → implement in C# from scratch.',
  },
  {
    rotationNumber: 36,
    track: 'DSA',
    kind: 'foundation',
    title: '1D Dynamic Programming',
    grokkingChapter: 11,
    problemSet: 13,
    sources: [],
    notes: 'Read Ch 11 fully first — longer chapter, expect 3–4 reading sessions.',
  },
  {
    rotationNumber: 37,
    track: 'HLD',
    kind: 'applied',
    title: 'Design Twitter',
    sources: [
      { ...SDP, label: `${SDP.label} — the fan-out problem` },
      bbg('Design a Social Media Feed'),
    ],
    notes:
      'The primer covers the fan-out problem, ByteByteGo the feed-generation angle. Read both → close → write your own design.',
  },
  {
    rotationNumber: 38,
    track: 'LLD',
    kind: 'applied',
    title: 'Elevator System',
    sources: [ALLD],
    notes: 'Study → close → implement in C#.',
  },
  {
    rotationNumber: 39,
    track: 'DSA',
    kind: 'foundation',
    title: '2D Dynamic Programming',
    problemSet: 14,
    sources: [],
    notes: 'No Grokking chapter for this pattern — go straight to the problem set.',
  },
  {
    rotationNumber: 40,
    track: 'HLD',
    kind: 'applied',
    title: 'Design a Chat System',
    sources: [bbg('Design a Chat System')],
    notes: 'Strongest available write-up for this one. Read → close → write your own design.',
  },
  {
    rotationNumber: 41,
    track: 'LLD',
    kind: 'applied',
    title: 'Rate Limiter',
    sources: [ALLD],
    notes: 'Study → close → implement in C#.',
  },
  {
    rotationNumber: 42,
    track: 'DSA',
    kind: 'foundation',
    title: 'Intervals',
    problemSet: 15,
    sources: [],
    notes: 'No Grokking chapter for this pattern — go straight to the problem set.',
  },
  {
    rotationNumber: 43,
    track: 'HLD',
    kind: 'applied',
    title: 'Design Instagram',
    sources: [
      { ...KPS, label: `${KPS.label} — primary, clean write-up` },
      { ...SDP, label: `${SDP.label} — CDN and image storage sections` },
    ],
    notes: 'Read both → close → write your own design.',
  },
  {
    rotationNumber: 44,
    track: 'LLD',
    kind: 'applied',
    title: 'LRU Cache',
    sources: [ALLD],
    notes: 'Study → close → implement in C#.',
  },
];

export const ROTATION_BY_NUMBER: ReadonlyMap<number, RotationDefinition> = new Map(
  ROTATION.map((item) => [item.rotationNumber, item]),
);

/** After #44 the plan moves to mock-interview mode. */
export const MOCK_INTERVIEW_PHASE = {
  title: 'Mock Interview Mode',
  description: 'DSA + HLD + LLD in one session, simulating a real interview loop.',
  source: { label: 'Pramp — free peer mock interviews', url: 'https://www.pramp.com' } as Source,
} as const;
