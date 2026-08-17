# Senior Developer Interview Prep — Revised Plan (v2)
> This supersedes the original PLAN.md entirely.
> Every decision here was made deliberately — do not revert to the original.
> Feed this into the tracker app to update rotation, sources, and spaced repetition.

---

## Who This Is For

- 4 years experience, C#/.NET core, some React and Angular
- Mid-level (~$93k), targeting Senior Full-Stack at mid-size tech
- Target companies: RethinkFirst, Persante Health Care, HCSS, Rocket Companies, eClinical Solutions
- Mid-size, not FAANG — interviews lean practical, LLD/system-design heavy, less LeetCode-hard grinding
- DDIA completed in full. Grokking Algorithms in progress.

---

## Learning Profile

- Learn by doing — read/watch first, then immediately practice
- Session-paced, not day-locked — stay on something until genuinely done
- Reading pace: ~10 pages/session for dense material
- Available: ~2 hrs weekday evenings, 3–4 hrs Saturdays
- Biggest consistency killer: getting stuck and giving up
- Fix: 15-min timer rule (try 15 min → read approach not code → try 10 more → read full solution → close → write from memory)
- DDIA fully read — leverage for distributed systems and consistency trade-off discussions

---

## Three-Track Rotation

Stay on a subcomponent until genuinely done, then move to the next track.
Do not move on because a day ended.

**Done means:**
- DSA: chapter read in full AND full problem set completed (medium solved cold, under 25 min, no hints)
- HLD: all sources read, can explain trade-offs unscripted without notes
- LLD: Refactoring Guru read, C# example typed from blank file, can name a real scenario for it

**DSA has two sub-checkboxes:**
1. 📖 Grokking chapter read in full (do not start problems mid-chapter)
2. 💻 Full problem set completed

**Patterns with no Grokking chapter:** go straight to problem set. No book reading step.
These are explicitly flagged as `NO CHAPTER` in the rotation table below.

---

## Grokking Pacing Rule

Read the full chapter across however many sessions it takes at ~10 pages/session.
Do not start the problem set until the chapter is finished.
Do not move to the next chapter until the problem set is finished.

Some chapters are short (~15 pages = 1–2 sessions).
Some are long (~40 pages = 3–4 sessions).
Respect the pace — do not rush.

**Chapters with no LeetCode match (read-only, no problems):**
- Ch 4: Quicksort — sorting problems in Ch 2 set cover this adequately
- Ch 12: KNN — ML-flavored, not a coding interview topic
- Ch 13: Where to Go Next — survey chapter, read for awareness only

---

## Spaced Repetition System (Design A — interval-based)

### Intervals

| Completion type | Review schedule |
|----------------|----------------|
| Normal (solved without much trouble) | Day 3 → Day 10 → Day 30 |
| Flagged "needed help" | Day 1 → Day 4 → Day 14 |
| Failed a review | Reset to Day 1 → Day 4 → Day 14 |
| Passed all three reviews cleanly | Long-term pool, no further scheduled reviews |

### Session-start queue

- Check due-today queue before rotation work every session
- Cap: 3 items max, 15 minutes max — then move to rotation
- If more than 3 items are due, defer excess to next session — no guilt, no backlog spiral
- Items flagged "needed help" are 3x more likely to appear when multiple items are due same day

### Review format by track

- **DSA**: solve cold with timer, no hints, 20 min max. Cannot solve = flag and reset to Day 1.
- **HLD**: open blank doc, write concept and trade-offs unscripted, compare to notes. Missed main trade-offs = flag and reset.
- **LLD**: open blank C# file, implement pattern from scratch. Needed to look anything up = flag and reset.

### Tracker app changes required

- Add "next review date" field per item
- Add "due today" queue surfaced at session start, capped at 3 items / 15 min
- Wire existing "needed help" / stuck flag to accelerated interval (Day 1 → Day 4 → Day 14)
- Items that fail a review reset to Day 1 interval automatically

---

## Full Rotation Table

Sources are specified per item. Where a source order is given, follow it.
First source = primary. Subsequent = supplementary.

| # | Track | Subcomponent | Grokking Chapter | Sources | Notes |
|---|-------|-------------|-----------------|---------|-------|
| 1 | DSA | Arrays & Hashing | Ch 5: Hash Tables | Grokking Ch 5 → problem set | Read Ch 5 fully before any problems |
| 2 | HLD | Scalability & CAP theorem | — | 1. ByteByteGo "CAP Theorem Simplified" (YouTube, free) 2. system-design-primer (scalability + consistency/availability sections) | ByteByteGo first for visual intuition |
| 3 | LLD | Strategy pattern | — | https://refactoring.guru/design-patterns/strategy | Read then type C# example from blank file |
| 4 | DSA | Two Pointers | Ch 2: Selection Sort | Grokking Ch 2 → problem set | Ch 2 teaches sorted-array intuition that Two Pointers builds on |
| 5 | HLD | DNS & Load Balancers | — | 1. ByteByteGo "Load Balancing" (free) 2. system-design-primer DNS + load balancer sections | |
| 6 | LLD | Factory pattern | — | https://refactoring.guru/design-patterns/factory-method | Covers Factory Method and Abstract Factory |
| 7 | DSA | Sliding Window | NO CHAPTER | Problem set only | Pattern not covered in Grokking. Skip book step entirely. |
| 8 | HLD | Caching | — | 1. ByteByteGo "A Crash Course in Caching" (free blog series) 2. system-design-primer for interview framing | ByteByteGo stronger on caching specifically — covers write-through, write-back, cache-aside, eviction policies |
| 9 | LLD | Singleton pattern | — | https://refactoring.guru/design-patterns/singleton | Read the thread-safety section — that is the interview-relevant part for C# |
| 10 | DSA | Stack | NO CHAPTER | Problem set only | |
| 11 | HLD | SQL vs NoSQL & Replication | — | 1. karanpratapsingh/system-design (replication section) 2. system-design-primer (SQL vs NoSQL trade-offs) | Split by subtopic strength — karanpratapsingh for replication, primer for SQL/NoSQL |
| 12 | LLD | Observer pattern | — | https://refactoring.guru/design-patterns/observer | |
| 13 | DSA | Binary Search | Ch 1: Introduction to Algorithms | Grokking Ch 1 → problem set | Read Ch 1 fully first |
| 14 | HLD | Sharding | — | 1. ByteByteGo "Database Sharding" (free) 2. system-design-primer | |
| 15 | LLD | Decorator pattern | — | https://refactoring.guru/design-patterns/decorator | |
| 16 | DSA | Linked List | NO CHAPTER | Problem set only | |
| 17 | HLD | Message Queues | — | 1. ByteByteGo "Message Queue" post (free) 2. karanpratapsingh/system-design (async patterns) | ByteByteGo covers Kafka-style vs RabbitMQ-style trade-offs at right depth for mid-size interviews |
| 18 | LLD | Adapter pattern | — | https://refactoring.guru/design-patterns/adapter | |
| 19 | DSA | Trees | Ch 7: Trees + Ch 8: Balanced Trees | Grokking Ch 7 + Ch 8 → problem set | Read BOTH chapters fully before starting any problems |
| 20 | HLD | Consistent Hashing | — | 1. ByteByteGo "Consistent Hashing" (free) 2. system-design-primer | |
| 21 | LLD | Builder pattern | — | https://refactoring.guru/design-patterns/builder | |
| 22 | DSA | Heap / Priority Queue | NO CHAPTER | Problem set only | |
| 23 | HLD | API Design & REST best practices | — | 1. ByteByteGo "API Design" post (free, interview framing) 2. Microsoft REST API Guidelines https://github.com/microsoft/api-guidelines (free, .NET depth) | Microsoft guidelines directly relevant to your .NET background and target companies |
| 24 | LLD | SOLID principles | — | 1. Microsoft "SOLID Principles in C#" docs.microsoft.com (free) 2. Refactoring Guru supplementary | .NET-flavored and interview-practical |
| 25 | DSA | Backtracking / Recursion | Ch 3: Recursion | Grokking Ch 3 → problem set | Read Ch 3 fully first |
| 26 | HLD | Microservices vs monolith / DDD | — | 1. Fowler "Microservices" article martinfowler.com (free) 2. Fowler "MonolithFirst" article martinfowler.com (free) 3. ByteByteGo "Microservices vs Monolith" for visual recap | Fowler gives the nuanced answer mid-size interviewers actually want — not "microservices always wins" |
| 27 | LLD | Repository / Unit of Work pattern | — | 1. Microsoft EF Core docs — Repository pattern docs.microsoft.com (free) 2. https://github.com/ashishps1/awesome-low-level-design (implementation reference) | Directly relevant to your EF Core background |
| 28 | DSA | Graphs — BFS/DFS | Ch 6: Breadth-First Search | Grokking Ch 6 → problem set | Read Ch 6 fully first |
| 29 | HLD | Distributed transactions & eventual consistency | — | 1. Your DDIA Ch 7–9 notes (review first) 2. system-design-primer for interview framing | Review your own DDIA notes first — you already have the depth, this surfaces it for interviews |
| 30 | HLD | Circuit breakers & resilience patterns | — | 1. Fowler "CircuitBreaker" article martinfowler.com (free) 2. Microsoft Azure Architecture Center — Retry pattern + Circuit Breaker pattern docs.microsoft.com (free) | Azure docs directly relevant to your .NET/Azure stack |
| 31 | DSA | Graphs — Dijkstra | Ch 9: Dijkstra's Algorithm | Grokking Ch 9 → problem set | Read Ch 9 fully first |
| 32 | HLD | Rate limiting (architecture concept) | — | 1. ByteByteGo "Rate Limiting" post (free — covers token bucket, leaky bucket, sliding window) 2. system-design-primer supplementary | Architecture-level concept — distinct from the LLD Rate Limiter applied problem at #41 |
| 33 | DSA | Greedy | Ch 10: Greedy Algorithms | Grokking Ch 10 → problem set | Read Ch 10 fully first |
| 34 | HLD (applied) | Design a URL Shortener | — | system-design-primer write-up (free — most thorough free treatment with component breakdown and trade-off discussion) | Read fully → close everything → write your own design from scratch → compare |
| 35 | LLD (applied) | Parking Lot | — | https://github.com/ashishps1/awesome-low-level-design | Study the write-up → close it → implement in C# from scratch |
| 36 | DSA | 1D Dynamic Programming | Ch 11: Dynamic Programming | Grokking Ch 11 → problem set | Read Ch 11 fully first — longer chapter, expect 3–4 reading sessions |
| 37 | HLD (applied) | Design Twitter | — | 1. system-design-primer (fan-out problem — core of Twitter's design) 2. ByteByteGo "Design a Social Media Feed" post (free, complementary angle on feed generation) | Read both → close → write your own design |
| 38 | LLD (applied) | Elevator System | — | https://github.com/ashishps1/awesome-low-level-design | Study → close → implement in C# |
| 39 | DSA | 2D Dynamic Programming | NO CHAPTER | Problem set only | |
| 40 | HLD (applied) | Design a Chat System | — | ByteByteGo "Design a Chat System" (free — strongest available write-up for this specific problem) | Read → close → write your own design |
| 41 | LLD (applied) | Rate Limiter | — | https://github.com/ashishps1/awesome-low-level-design | Study → close → implement in C# |
| 42 | DSA | Intervals | NO CHAPTER | Problem set only | |
| 43 | HLD (applied) | Design Instagram | — | 1. karanpratapsingh/system-design (primary, clean write-up) 2. system-design-primer (CDN and image storage sections specifically) | Read both → close → write your own design |
| 44 | LLD (applied) | LRU Cache | — | https://github.com/ashishps1/awesome-low-level-design | Study → close → implement in C# |

**After #44 → Mock Interview Mode**
Full mock sessions combining DSA + HLD + LLD in the same sitting.
Use https://www.pramp.com for peer mock interviews.

---

## Full DSA Problem Sets

8–12 problems per pattern. Easy first, then medium.
Done when you can solve a medium cold, under 25 minutes, no hints.

Unchanged from the original PLAN.md — see `src/app/data/problem-sets.data.ts`.

---

## STAR Stories

Write one per week. Do not wait until you are applying.
4 of your 5 target jobs explicitly require mentoring and leadership signals.

Unchanged from the original PLAN.md — see `src/app/data/star-stories.data.ts`.

---

## .NET Depth to Review Before Applying

- async/await internals — how it works under the hood, not just how to use it
- DI lifetimes — scoped vs transient vs singleton, when each goes wrong
- Garbage collection basics — generations, GC pressure, how to avoid it
- EF Core — N+1 problem, AsNoTracking, query vs command separation
- REST API design — versioning, pagination, idempotency, error response format

Not tracked in the app yet — reading list only.

---

## Communication Habit (weekly, outside the rotation)

Once a week, narrate your approach to a problem out loud before writing code — even alone.
Senior interviews are judged as much on how you communicate trade-offs as on correctness.
This is the single biggest gap between "I can solve this" and "I interview well."

---

## What Changed vs. the Original PLAN.md

| Area | Original | This version |
|------|----------|-------------|
| Grokking pacing | One chapter per rotation slot, interleaved with problems | Full chapter read fully before any problems — Option C. Chapter sessions and problem sessions are completely separate. |
| Patterns with no Grokking chapter | Silently mapped to adjacent problems or left ambiguous | Explicitly flagged as NO CHAPTER in rotation table. Go straight to problems for: Sliding Window, Stack, Linked List, Heap, 2D DP, Intervals |
| Spaced repetition | One cold re-solve after track switch, DSA only | Design A: Day 3/10/30 for all three tracks. Difficulty-weighted (accelerated for flagged items). 15-min session-start queue capped at 3 items. |
| HLD sources | Same two sources (ByteByteGo + primer) for every topic | Per-topic recommendation. Source order specified and meaningful — follow it. |
| LLD sources | Refactoring Guru for all patterns, no distinction | Confirmed for patterns 1–7. Microsoft docs added for SOLID and Repository/Unit of Work. |
| Applied HLD problems | Listed without sources | Source-first: read the best write-up per problem, close it, write your own design |
| System design framing | Folded into HLD with generic sources | Option B: same source-first rule as foundations, best per-problem write-up specified |
| Tracker app | Original fields | Add: next review date per item, due-today session-start queue capped at 3 items / 15 min |

---

## Implementation notes (added when this was wired into the app)

- The app already had per-item `sources` and DSA-completes-when-chapter-AND-problems-done in
  place before this revision — those parts of the "Tracker app changes required" list needed no
  code change, only new data.
- A few ByteByteGo posts/videos and Microsoft/Azure docs pages above were cited by title only, with
  no URL. Rather than guess a slug, `rotation.data.ts` links those to the correct root/hub page
  and keeps the specific title as the label, flagged `(verify exact link)`. Swap in the exact URL
  once you have it — see the file header comment for the full list.
- `.NET Depth to Review` and the weekly `Communication Habit` are intentionally not tracked in the
  app — they're reading/practice notes outside the four structural changes that were asked for
  (Grokking pacing, spaced repetition, HLD/LLD/system-design sourcing). Say the word if you want
  these turned into trackable items too.
