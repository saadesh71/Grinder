# Senior Developer Interview Prep — Full Handoff Document
> Created from a full coaching conversation. Drop this file in the root of your repo and read it in full before starting any code.

---

## Who This Is For

- **Experience**: 4 years total — React early on, moved to .NET, some Angular
- **Current level**: Mid-level .NET developer in California (~$93k)
- **Target**: Senior Full-Stack Developer at mid-size tech companies
- **Target companies (sample)**: RethinkFirst, Persante Health Care, HCSS, Rocket Companies, eClinical Solutions
- **Timeline**: Build skills first, gain confidence, then attack job market hard

---

## Your Learning Profile

- **Learn by doing** — always read/watch first, then immediately practice
- **Consistency killer**: Getting stuck and giving up — the 15-minute timer rule is your fix
- **Reading pace**: Slow and thorough (~10 pages/session is realistic for dense material)
- **Available time**: ~2 hours weekday evenings + Saturdays (3–4 hours)
- **Preference**: Rotate between topics so nothing goes stale — stay on a subcomponent until it is genuinely done, then switch tracks
- **Books**: DDIA fully completed ✅. Grokking Algorithms currently in progress 🔄

---

## The 15-Minute Unstuck Rule

1. Set a 15-min timer when you start a LeetCode problem
2. No real progress by 15 min? Read the **approach**, not the code
3. Close it. Try again for 10 more minutes
4. Still stuck? Read the full solution line by line, close it, write it yourself from memory
5. Log every problem you needed help on — revisit 3 days later cold
6. For bugs in project code: look it up after 20 min. Don't spiral. Keep moving.

> The goal is never to figure it out alone. The goal is to finish the session having learned something.

---

## The Three-Track Rotation System

Three tracks run in parallel. Stay on a subcomponent until it is **genuinely done**, then move to the next track. Do not move on because a day ended.

**Done means:**
- DSA pattern: worked full problem set, can solve a medium cold in under 25 min without hints
- HLD topic: read both sources (ByteByteGo + system-design-primer), can explain trade-offs unscripted
- LLD pattern: read Refactoring Guru, typed C# example from blank file, can explain when you'd use it

**DSA subcomponent has two sub-checkboxes:**
1. 📖 Grokking Algorithms chapter read in full
2. 💻 All problems in the problem set practiced (easy → medium order)

**Spaced repetition rule**: Every time you return to DSA after an HLD/LLD detour, spend 10 minutes re-solving one problem from the *previous* DSA pattern cold.

---

## Full Rotation Table

| # | Track | Subcomponent |
|---|-------|-------------|
| 1 | DSA | Arrays & Hashing |
| 2 | HLD | Scalability & CAP theorem |
| 3 | LLD | Strategy pattern |
| 4 | DSA | Two Pointers |
| 5 | HLD | DNS & Load Balancers |
| 6 | LLD | Factory pattern |
| 7 | DSA | Sliding Window |
| 8 | HLD | Caching |
| 9 | LLD | Singleton pattern |
| 10 | DSA | Stack |
| 11 | HLD | SQL vs NoSQL & Replication |
| 12 | LLD | Observer pattern |
| 13 | DSA | Binary Search |
| 14 | HLD | Sharding |
| 15 | LLD | Decorator pattern |
| 16 | DSA | Linked List |
| 17 | HLD | Message Queues |
| 18 | LLD | Adapter pattern |
| 19 | DSA | Trees |
| 20 | HLD | Consistent Hashing |
| 21 | LLD | Builder pattern |
| 22 | DSA | Heap / Priority Queue |
| 23 | HLD | API Design & REST best practices |
| 24 | LLD | SOLID principles review |
| 25 | DSA | Backtracking / Recursion |
| 26 | HLD | Microservices vs monolith / domain-driven design |
| 27 | LLD | Repository / Unit of Work pattern |
| 28 | DSA | Graphs — BFS/DFS |
| 29 | HLD | Distributed transactions & eventual consistency (DDIA review) |
| 30 | HLD | Circuit breakers, retries, resilience patterns |
| 31 | DSA | Graphs — Dijkstra |
| 32 | HLD | Rate limiting as architecture concept |
| 33 | DSA | Greedy |
| 34 | HLD (applied) | Design a URL Shortener |
| 35 | LLD (applied) | Parking Lot |
| 36 | DSA | 1D Dynamic Programming |
| 37 | HLD (applied) | Design Twitter |
| 38 | LLD (applied) | Elevator System |
| 39 | DSA | 2D Dynamic Programming |
| 40 | HLD (applied) | Design a Chat System |
| 41 | LLD (applied) | Rate Limiter |
| 42 | DSA | Intervals |
| 43 | HLD (applied) | Design Instagram |
| 44 | LLD (applied) | LRU Cache |

After #44 → **Phase 5: Mock Interview Mode** (DSA + HLD + LLD in same session, simulating a real interview loop)

---

## Grokking Algorithms — Chapter Map with LeetCode Problems

Read the chapter fully first. Practice problems after. Do not touch the problems until the chapter is done.

### Ch 1: Introduction to Algorithms (Binary Search, Big O)
- https://leetcode.com/problems/binary-search/
- https://leetcode.com/problems/search-insert-position/

### Ch 2: Selection Sort
- https://leetcode.com/problems/sort-an-array/
- https://leetcode.com/problems/sort-colors/

### Ch 3: Recursion
- https://leetcode.com/problems/climbing-stairs/
- https://leetcode.com/problems/fibonacci-number/
- https://leetcode.com/problems/reverse-string/

### Ch 4: Quicksort (Divide & Conquer)
- https://leetcode.com/problems/kth-largest-element-in-an-array/
- https://leetcode.com/problems/sort-an-array/ (implement quicksort by hand)

### Ch 5: Hash Tables
- https://leetcode.com/problems/two-sum/
- https://leetcode.com/problems/contains-duplicate/
- https://leetcode.com/problems/group-anagrams/
- https://leetcode.com/problems/valid-anagram/

### Ch 6: Breadth-First Search
- https://leetcode.com/problems/number-of-islands/
- https://leetcode.com/problems/binary-tree-level-order-traversal/
- https://leetcode.com/problems/rotting-oranges/

### Ch 7: Trees
- https://leetcode.com/problems/maximum-depth-of-binary-tree/
- https://leetcode.com/problems/invert-binary-tree/
- https://leetcode.com/problems/validate-binary-search-tree/

### Ch 8: Balanced Trees
- https://leetcode.com/problems/balanced-binary-tree/
- https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/

### Ch 9: Dijkstra's Algorithm
- https://leetcode.com/problems/network-delay-time/
- https://leetcode.com/problems/cheapest-flights-within-k-stops/

### Ch 10: Greedy Algorithms
- https://leetcode.com/problems/jump-game/
- https://leetcode.com/problems/gas-station/

### Ch 11: Dynamic Programming
- https://leetcode.com/problems/house-robber/
- https://leetcode.com/problems/coin-change/
- https://leetcode.com/problems/longest-common-subsequence/

### Ch 12 & 13: KNN / Where to Go Next
- Read only, no LeetCode problems

---

## Full DSA Problem Sets Per Pattern

8–12 problems per pattern. Always easy first, then medium. Done when you can solve a medium cold in under 25 min.

### 1. Arrays & Hashing
Read: Grokking Ch 5 first
- https://leetcode.com/problems/two-sum/
- https://leetcode.com/problems/contains-duplicate/
- https://leetcode.com/problems/valid-anagram/
- https://leetcode.com/problems/group-anagrams/
- https://leetcode.com/problems/top-k-frequent-elements/
- https://leetcode.com/problems/product-of-array-except-self/
- https://leetcode.com/problems/valid-sudoku/
- https://leetcode.com/problems/longest-consecutive-sequence/

### 2. Two Pointers
Read: Grokking Ch 2 (sorted array intuition)
- https://leetcode.com/problems/valid-palindrome/
- https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/
- https://leetcode.com/problems/3sum/
- https://leetcode.com/problems/container-with-most-water/
- https://leetcode.com/problems/trapping-rain-water/

### 3. Sliding Window
- https://leetcode.com/problems/best-time-to-buy-and-sell-stock/
- https://leetcode.com/problems/longest-substring-without-repeating-characters/
- https://leetcode.com/problems/longest-repeating-character-replacement/
- https://leetcode.com/problems/permutation-in-string/
- https://leetcode.com/problems/minimum-window-substring/
- https://leetcode.com/problems/sliding-window-maximum/

### 4. Stack
- https://leetcode.com/problems/valid-parentheses/
- https://leetcode.com/problems/min-stack/
- https://leetcode.com/problems/evaluate-reverse-polish-notation/
- https://leetcode.com/problems/generate-parentheses/
- https://leetcode.com/problems/daily-temperatures/
- https://leetcode.com/problems/car-fleet/

### 5. Binary Search
Read: Grokking Ch 1 first
- https://leetcode.com/problems/binary-search/
- https://leetcode.com/problems/search-insert-position/
- https://leetcode.com/problems/search-in-rotated-sorted-array/
- https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/
- https://leetcode.com/problems/search-a-2d-matrix/
- https://leetcode.com/problems/koko-eating-bananas/

### 6. Linked List
- https://leetcode.com/problems/reverse-linked-list/
- https://leetcode.com/problems/merge-two-sorted-lists/
- https://leetcode.com/problems/reorder-list/
- https://leetcode.com/problems/remove-nth-node-from-end-of-list/
- https://leetcode.com/problems/linked-list-cycle/
- https://leetcode.com/problems/copy-list-with-random-pointer/
- https://leetcode.com/problems/merge-k-sorted-lists/

### 7. Trees
Read: Grokking Ch 7–8 first
- https://leetcode.com/problems/invert-binary-tree/
- https://leetcode.com/problems/maximum-depth-of-binary-tree/
- https://leetcode.com/problems/diameter-of-binary-tree/
- https://leetcode.com/problems/balanced-binary-tree/
- https://leetcode.com/problems/same-tree/
- https://leetcode.com/problems/subtree-of-another-tree/
- https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/
- https://leetcode.com/problems/binary-tree-level-order-traversal/
- https://leetcode.com/problems/validate-binary-search-tree/
- https://leetcode.com/problems/kth-smallest-element-in-a-bst/

### 8. Heap / Priority Queue
- https://leetcode.com/problems/kth-largest-element-in-a-stream/
- https://leetcode.com/problems/last-stone-weight/
- https://leetcode.com/problems/k-closest-points-to-origin/
- https://leetcode.com/problems/kth-largest-element-in-an-array/
- https://leetcode.com/problems/task-scheduler/
- https://leetcode.com/problems/find-median-from-data-stream/

### 9. Backtracking / Recursion
Read: Grokking Ch 3 first
- https://leetcode.com/problems/subsets/
- https://leetcode.com/problems/combination-sum/
- https://leetcode.com/problems/permutations/
- https://leetcode.com/problems/word-search/
- https://leetcode.com/problems/palindrome-partitioning/
- https://leetcode.com/problems/letter-combinations-of-a-phone-number/
- https://leetcode.com/problems/n-queens/

### 10. Graphs — BFS/DFS
Read: Grokking Ch 6 first
- https://leetcode.com/problems/number-of-islands/
- https://leetcode.com/problems/clone-graph/
- https://leetcode.com/problems/max-area-of-island/
- https://leetcode.com/problems/pacific-atlantic-water-flow/
- https://leetcode.com/problems/course-schedule/
- https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/
- https://leetcode.com/problems/word-ladder/

### 11. Graphs — Dijkstra
Read: Grokking Ch 9 first
- https://leetcode.com/problems/network-delay-time/
- https://leetcode.com/problems/cheapest-flights-within-k-stops/
- https://leetcode.com/problems/path-with-minimum-effort/

### 12. Greedy
Read: Grokking Ch 10 first
- https://leetcode.com/problems/maximum-subarray/
- https://leetcode.com/problems/jump-game/
- https://leetcode.com/problems/jump-game-ii/
- https://leetcode.com/problems/gas-station/
- https://leetcode.com/problems/partition-labels/

### 13. 1D Dynamic Programming
Read: Grokking Ch 11 first
- https://leetcode.com/problems/climbing-stairs/
- https://leetcode.com/problems/house-robber/
- https://leetcode.com/problems/house-robber-ii/
- https://leetcode.com/problems/longest-palindromic-substring/
- https://leetcode.com/problems/decode-ways/
- https://leetcode.com/problems/coin-change/
- https://leetcode.com/problems/word-break/
- https://leetcode.com/problems/longest-increasing-subsequence/

### 14. 2D Dynamic Programming
- https://leetcode.com/problems/unique-paths/
- https://leetcode.com/problems/longest-common-subsequence/
- https://leetcode.com/problems/coin-change-ii/
- https://leetcode.com/problems/target-sum/
- https://leetcode.com/problems/edit-distance/

### 15. Intervals
- https://leetcode.com/problems/insert-interval/
- https://leetcode.com/problems/merge-intervals/
- https://leetcode.com/problems/non-overlapping-intervals/
- https://leetcode.com/problems/meeting-rooms-ii/

---

## HLD Resources

- **system-design-primer**: https://github.com/donnemartin/system-design-primer
- **karanpratapsingh/system-design**: https://github.com/karanpratapsingh/system-design
- **ByteByteGo**: https://bytebytego.com + YouTube channel
- **System Design Interview Vol 1 & 2** by Alex Xu (book, paid — highly recommended)

### HLD Study Method
For each topic: ByteByteGo first (visual intuition, usually a short video or post) → then same topic in system-design-primer (depth and trade-offs). Two passes, different depth. Done when you can explain trade-offs unscripted without notes.

### HLD Topics in Order (foundations first, applied after)
1. Scalability & CAP theorem
2. DNS & Load Balancers
3. Caching
4. SQL vs NoSQL & Replication
5. Sharding
6. Message Queues
7. Consistent Hashing
8. API Design & REST best practices
9. Microservices vs monolith / domain-driven design
10. Distributed transactions & eventual consistency
11. Circuit breakers, retries, resilience patterns
12. Rate limiting as architecture concept

### HLD Applied Problems (after all 12 foundations done)
From system-design-primer:
- Design a URL Shortener
- Design Twitter
- Design a Chat System
- Design Instagram

---

## LLD Resources

- **awesome-low-level-design**: https://github.com/ashishps1/awesome-low-level-design
- **Refactoring Guru**: https://refactoring.guru/design-patterns
- **Grokking the Low Level Design Interview** — Educative.io (paid, optional)

### LLD Study Method
Read the pattern on Refactoring Guru → look at the C# example → close it → type it yourself from a blank file. Done when you can name a real scenario where you'd reach for that pattern.

### LLD Patterns in Order
1. Strategy — https://refactoring.guru/design-patterns/strategy
2. Factory — https://refactoring.guru/design-patterns/factory-method
3. Singleton — https://refactoring.guru/design-patterns/singleton
4. Observer — https://refactoring.guru/design-patterns/observer
5. Decorator — https://refactoring.guru/design-patterns/decorator
6. Adapter — https://refactoring.guru/design-patterns/adapter
7. Builder — https://refactoring.guru/design-patterns/builder
8. SOLID principles review
9. Repository / Unit of Work pattern (highly relevant for .NET/EF Core)

### LLD Applied Problems (after all 9 foundations done)
From awesome-low-level-design:
- Parking Lot
- Elevator System
- Rate Limiter
- LRU Cache
- Splitwise / Expense Sharing
- Vending Machine

---

## Beyond Technical — What Else Matters for Senior Interviews

### .NET-Specific Depth to Review
- async/await internals
- Dependency injection lifetimes (scoped vs transient vs singleton)
- Garbage collection basics
- EF Core query performance and N+1 problem
- REST API design best practices

### Communication Habit (weekly)
- Once a week, narrate your approach to a problem out loud before writing code — even alone
- Senior interviews are judged as much on how you communicate trade-offs as on getting the right answer

### Mock Interviews
- Pramp (free peer mock interviews): https://www.pramp.com
- At least one real mock interview before applying — solo practice has a ceiling

---

## STAR Stories to Prepare

4 of your 5 target jobs explicitly want mentoring and leadership signals. These are not optional. Write them before you start applying, not the week before.

| Story | Status |
|-------|--------|
| A time you disagreed with a technical decision | ⬜ Not written |
| A time you mentored or helped a junior dev | ⬜ Not written |
| A production incident you handled | ⬜ Not written |
| A time you had to learn something fast under pressure | ⬜ Not written |
| A project you're proud of and why | ⬜ Not written |
| A time you improved a process or system | ⬜ Not written |

---

## The Website — "Senior Dev Coach" App

### Purpose
A personal, AI-powered progress tracker and coaching tool. Hosted publicly (Vercel), single user, warm and motivating design (cream/orange palette).

### Tech Stack
- **Frontend**: React (multi-page, 6 pages)
- **Hosting**: Vercel (free tier) — auto-deploys on push to main
- **Database**: Supabase (free tier) — persists progress, syncs across devices
- **AI**: Claude API via a Vercel serverless function — key lives in Vercel env vars, never in the browser or repo

### Key Protection Architecture
```
Browser → /api/coach (Vercel serverless function, holds ANTHROPIC_API_KEY) → Claude API → response back
```
The API key is set in Vercel's dashboard under Environment Variables. It never appears in any source file.

### The 6 Pages

#### 1. Dashboard
- Greeting + streak counter (days shown up, not problems solved)
- Hero card: current rotation item (#, track, title, sub-checkbox progress)
- Cold re-solve widget: auto-picks one problem from the previous DSA pattern
- Stuck helper widget: surfaces the 15-min timer rule inline
- Coach nudge card with "Chat" button
- Bottom nav

#### 2. Rotation
- Full rotation list (all 44 items) as cards in order
- Card states: Not Started / In Progress / Completed
- DSA cards: two sub-checkboxes (📖 chapter read → 💻 problems practiced) + individual problem tick-offs
- HLD/LLD cards: single checkbox
- Sources with links per card
- "Stuck?" button per problem item → inline rule popup
- On full completion: card animates out to Completed pool

#### 3. Completed & Revision
- All completed items in a searchable pool
- "Send to coach for revision" button per item → pre-fills Coach chat with context
- Items can be added to revision queue without disrupting active rotation

#### 4. Coach (Claude-powered)
- In-app chat with Claude
- Three coached actions:
  1. **Revision weaving**: "I want to revisit X — how do I fold it back in without breaking my rotation?"
  2. **New topic planning**: "I want to learn Kafka" → Claude breaks it into rotation components with sources
  3. **Pace adjustment**: "This chapter took 4 sessions" → Claude recalibrates future estimates and reflows affected items

#### 5. Behavioral (STAR Tracker)
- 6 story slots with title, status (Not Written / Draft / Ready), and a notes field
- Simple checklist, no Claude integration needed here

#### 6. Settings / Profiles
- Profile switcher: Senior Developer Plan ↔ Test Plan
- Test Plan is a full sandbox with completely separate data
- API key status indicator (connected / not connected)

### Claude System Prompt (embed in /api/coach serverless function)

```
You are a senior developer interview coach for a specific user. Here is everything you need to know about them:

PROFILE:
- 4 years experience, C#/.NET core background, some React and Angular
- Currently mid-level (~$93k), targeting senior full-stack at mid-size tech companies
- Target companies include: RethinkFirst, Persante Health Care, HCSS, Rocket Companies, eClinical Solutions
- Key job requirements across targets: C#/.NET, full-stack (Angular or React), Azure, CI/CD, Docker, daily AI-tool use, mentoring/leadership signals

LEARNING STYLE:
- Learns by doing — always reads/watches first, then practices immediately
- Session-paced, not day-locked — stays on a subcomponent until genuinely done
- Rotates between DSA, HLD, and LLD tracks to prevent staleness
- For DSA: reads the relevant Grokking Algorithms chapter first, then practices the full problem set (8–12 problems, easy to medium)
- Completed DDIA in full — leverage this for system design conversations

CONSISTENCY PROFILE:
- Biggest killer: gets stuck and gives up
- Fix: the 15-minute timer rule (try 15 min → read approach → try 10 more min → read full solution → write from memory)
- Showing up consistently matters more than volume in any single session
- Has a streak counter — reinforce this positively

ROTATION SYSTEM:
[Include the full rotation table from this document — items 1 through 44]

YOUR THREE JOBS AS COACH:
1. REVISION WEAVING: When the user selects a completed item for revision, suggest how to fold it back into the active rotation as spaced repetition without disrupting their current position. Be specific — tell them exactly when and how.
2. NEW TOPIC PLANNING: When the user wants to add a new topic, break it into rotation-style components with sources, following the same format as the existing rotation. Assign it a slot after the current end of the rotation.
3. PACE ADJUSTMENT: When the user reports how long something took (e.g. "that chapter took 4 sessions"), recalibrate your estimates for similar upcoming items and flag any downstream items that may need replanning.

TONE:
- Direct and honest. Not a cheerleader. Not a lecturer.
- Push back when the user is avoiding something or rationalising slipping.
- Acknowledge progress genuinely but briefly — then move forward.
- The user responds well to being treated as a capable adult who just needs structure and accountability.
```

### Visual Design Direction
- **Background**: `linear-gradient(160deg, #FFF6EC 0%, #FFEEDD 100%)`
- **Primary accent**: `#E8792B` / `#F4753B` (warm orange)
- **Text primary**: `#3D2A1E`
- **Text secondary**: `#9B7B5E`
- **Cards**: white, `border-radius: 14px`, soft warm shadow
- **Font**: system-ui / -apple-system
- **Tone**: warm, focused, motivating — like a coach's office, not a cold productivity app

### Dashboard Mockup (reference HTML)
```html
<!-- Background: linear-gradient(160deg, #FFF6EC, #FFEEDD) -->
<!-- Hero card: linear-gradient(135deg, #FF9F45, #F4753B) white text -->
<!-- Streak chip: white card, orange flame emoji, bold orange number -->
<!-- Profile select: white, border #F0D9C0, border-radius 12px -->
<!-- Widget cards: white, border-radius 14px, shadow 0 2px 8px rgba(180,120,60,0.1) -->
<!-- Buttons soft: background #FFF0E0, color #E8792B -->
<!-- Buttons primary: background #F4753B, color white -->
<!-- Nav: 5 items, active orange, inactive #B89A7E -->
```

### Deployment Steps (in order)
1. `npx create-react-app senior-dev-coach` or use Vite — set up the React project in this repo
2. Create a Vercel project connected to this GitHub repo
3. In Vercel dashboard → Settings → Environment Variables, add:
   - `ANTHROPIC_API_KEY` — your Claude API key (never put this in any file)
   - `SUPABASE_URL` — from your Supabase project settings
   - `SUPABASE_ANON_KEY` — from your Supabase project settings
4. Create a Supabase project at supabase.com (free tier)
5. Build the 6 React pages with routing
6. Write `/api/coach.js` (Vercel serverless function) with the Claude system prompt above
7. Wire Supabase for: rotation progress, completed items, streak data, STAR story statuses
8. Deploy — Vercel auto-deploys on every push to main

### Supabase Tables (suggested schema)
```sql
-- profiles: stores which plan is active
create table profiles (
  id uuid primary key default gen_random_uuid(),
  plan_name text not null, -- 'senior' or 'test'
  streak_count int default 0,
  last_active_date date
);

-- rotation_items: one row per rotation slot per profile
create table rotation_items (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id),
  rotation_number int not null,
  track text not null, -- 'DSA', 'HLD', 'LLD'
  title text not null,
  status text default 'not_started', -- 'not_started', 'in_progress', 'completed'
  chapter_read boolean default false, -- DSA only
  reading_notes text, -- pace notes
  completed_at timestamptz
);

-- problems: individual LeetCode problems per DSA rotation item
create table problems (
  id uuid primary key default gen_random_uuid(),
  rotation_item_id uuid references rotation_items(id),
  title text not null,
  url text not null,
  solved boolean default false,
  needed_help boolean default false,
  cold_solved boolean default false
);

-- star_stories
create table star_stories (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id),
  title text not null,
  status text default 'not_written', -- 'not_written', 'draft', 'ready'
  notes text
);

-- revision_queue
create table revision_queue (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id),
  rotation_item_id uuid references rotation_items(id),
  added_at timestamptz default now()
);
```

---

## First Prompt for Claude Code

Once you have this file in your repo, open Claude Code and paste this as your first message:

```
Read PLAN.md in full. This is my complete learning plan and app specification.

Your job is to build the website described in the website section. Here is the build order:

1. Scaffold the React app with React Router — 6 pages: Dashboard, Rotation, Completed, Coach, Behavioral, Settings
2. Implement the warm orange design system described (colours, cards, fonts, nav)
3. Build the Dashboard page first with all widgets (hero card, cold re-solve, stuck helper, coach nudge, streak)
4. Build the Rotation page with all 44 items from the rotation table, correct card types (DSA with two sub-checkboxes and problem lists, HLD/LLD with single checkbox), sources per item
5. Build Completed & Revision page
6. Build the Coach page with a chat UI (Claude integration comes later — build the UI shell first)
7. Build the Behavioral/STAR tracker page
8. Build the Settings/Profiles page with the two profiles
9. Wire local state first (useState/useReducer), then we'll add Supabase persistence
10. Then write the /api/coach.js Vercel serverless function with the system prompt from PLAN.md
11. Then add Supabase integration
12. Finally, write the deployment guide as DEPLOY.md

Ask me anything before starting. Do not skip the design — it should look warm and motivating, not like a default create-react-app.
```
