# Grinder

A personal senior-developer interview prep tracker with an AI coach.

The curriculum it tracks is in [`PLAN.md`](PLAN.md): a 44-item rotation across
three tracks — DSA, high-level design, and low-level design — worked in order,
one subcomponent at a time, rotating tracks so nothing goes stale.

The app exists for accountability, not note-taking:

- **A streak counts days shown up**, not problems solved, and lapses the moment
  a day is missed.
- **The 15-minute unstuck rule is one tap away** from every problem, because
  getting stuck and giving up is the thing that actually breaks consistency.
- **A cold re-solve widget** picks a problem from the previous completed DSA
  pattern, preferring ones that needed help and haven't been re-solved cold.
- **A Claude-powered coach** with three jobs: folding completed work back in as
  revision, breaking a new topic into rotation items, and recalibrating pace.

## Stack

| | |
|---|---|
| Frontend | Angular 22 — standalone, zoneless, signals |
| Styling | CSS custom properties, component-scoped styles |
| Storage | `StoragePort` interface: localStorage or Supabase |
| Auth | Supabase Auth with row-level security |
| Coach | `claude-opus-5`, streamed through a Vercel serverless function |
| Hosting | Vercel |

## Quick start

```bash
npm install
npm start
```

That runs with no accounts: progress goes to `localStorage`, there is no
sign-in, and the coach reports that its endpoint isn't deployed. Everything
else — the full rotation, streaks, cold re-solve, STAR tracker — works.

For the real setup (Supabase, Anthropic, Vercel) see [`DEPLOY.md`](DEPLOY.md).

## Layout

```
api/coach.ts                     serverless function; holds the Anthropic key
src/app/data/                    the 44 rotation items and 15 problem sets
src/app/core/storage/            StoragePort + localStorage and Supabase adapters
src/app/core/state/              signal stores
src/app/core/coach/              coach system prompt and SSE client
src/app/pages/                   the seven pages
supabase/schema.sql              tables, indexes, RLS policies
```

The rotation data has one source of truth. `src/app/data/rotation.data.ts`
drives the UI *and* generates the rotation table inside the coach's system
prompt, so the coach can never describe a different plan than the one on screen.

## Commands

| Command | What it does |
|---|---|
| `npm start` | Dev server on :4200 |
| `npm run build` | Production build |
| `npm test` | Unit tests (Vitest) |
| `npx tsc -p api/tsconfig.json --noEmit` | Type-check the serverless function |

## Design notes

The palette comes from PLAN.md's visual direction, with one deliberate
departure: several of the specified values fail WCAG AA for small text
(`#E8792B` on white is 2.9:1, white on the `#F4753B` button is 2.8:1). The
vivid oranges are kept for fills, borders, and large numerals; darker
`--accent-text` / `--accent-btn` / `--hero-gradient` carry anything with text
on it. Both sets are defined and commented in `src/styles.css`.
