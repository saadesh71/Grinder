# Deploying Grinder

Grinder is an Angular SPA on Vercel with one serverless function (`/api/coach`)
and Supabase for storage and auth. This is the whole setup, from a fresh clone
to a live URL.

## Prerequisites

- **Node 22.x.** Angular 22 requires `^22.22.3 || ^24.15.0 || >=26`. Check with
  `node -v`; if you use nvm-windows, `nvm use 22.23.2`.
- A GitHub repo (this one), a Vercel account, a Supabase project, and an
  Anthropic API key.

## 1. Run it locally, with no accounts at all

```bash
npm install
npm start
```

With no credentials configured the app runs in **local-only mode**: progress
lives in `localStorage`, there is no sign-in, and the Coach page will report
that `/api/coach` is not deployed. Everything else works, including the full
44-item rotation. This is the fastest way to see the app.

## 2. Supabase

1. Create a project at [supabase.com](https://supabase.com) (free tier is fine).
2. **SQL Editor → New query** → paste all of [`supabase/schema.sql`](supabase/schema.sql)
   → Run. It creates five tables, the indexes, and row-level security policies.
   It is safe to re-run.
   - **Already ran `schema.sql` before PLAN_v2.md's spaced-repetition system was added?**
     `create table if not exists` doesn't add columns to a table that already exists, so also
     run [`supabase/migrations/002_spaced_repetition.sql`](supabase/migrations/002_spaced_repetition.sql)
     once — it adds the review-tracking columns and drops the now-unused `cold_solved` column.
     Skip it on a fresh project; `schema.sql` alone already has everything.
3. **Authentication → Sign In / Providers → disable "Allow new users to sign
   up".** This app has one user. Leaving signups on lets strangers create
   accounts — RLS would keep them out of your data, but they could still spend
   your Anthropic budget through `/api/coach`.
4. **Authentication → Users → Add user.** Set an email and password, and tick
   "Auto Confirm User".
5. **Project Settings → API** → copy the Project URL and the `anon` public key.

Then locally:

```bash
cp .env.example .env      # fill in SUPABASE_URL and SUPABASE_ANON_KEY
npm start
```

`npm start`, `npm run build`, and `npm test` all run `scripts/generate-env.mjs`
first, which writes `src/environments/environment.generated.ts` from the
environment. That file is gitignored, so project values never enter the repo.

The anon key is public by design — it identifies the project and is protected
by RLS, not by secrecy. Generating it at build time simply avoids advertising
your project in a public repo.

On first sign-in the app seeds 44 rotation items, 93 problems, and 6 STAR
stories for each of the two plans.

## 3. Anthropic

Get a key from [console.anthropic.com](https://console.anthropic.com). It is
only ever read by `api/coach.ts` — it is never sent to the browser and must
never be committed. **Do not put it in `.env` if there is any chance you commit
that file**; set it in Vercel instead, and use `vercel env pull` for local work.

The function uses `claude-opus-5` with `effort: "low"` and streams the reply.
The system prompt is prompt-cached, so every turn after the first in a
conversation re-reads it at roughly a tenth of the input cost. For one person
having a few coaching conversations a week this is cents per month.

## 4. Vercel

1. **Add New → Project** → import this GitHub repo. Vercel detects Angular;
   `vercel.json` pins the build command and output directory.
2. **Settings → Environment Variables** — add all three to Production,
   Preview, and Development:

   | Name | Value | Reaches the browser? |
   |---|---|---|
   | `ANTHROPIC_API_KEY` | your Anthropic key | **No** — server only |
   | `SUPABASE_URL` | Supabase Project URL | Yes (public by design) |
   | `SUPABASE_ANON_KEY` | Supabase `anon` key | Yes (public by design) |

3. **Settings → General → Node.js Version → 24.x** (`engines.node` in
   `package.json` should already select this). Not 22.x — Angular 22 hard-requires
   Node `^22.22.3 || ^24.15.0 || >=26.0.0` at build time, and Vercel's 22.x build
   image can lag a patch behind that floor, which fails the build outright
   (`Error: Command "npm run build" exited with 3`). 24.x avoids depending on
   Vercel catching their 22.x image up.
4. Deploy. Every push to `main` redeploys.

> `/api/coach` verifies the caller's Supabase JWT before it calls Anthropic. If
> `SUPABASE_URL` and `SUPABASE_ANON_KEY` are missing from the Vercel
> environment, that check is skipped and **the endpoint is open to anyone who
> finds the URL**. Set all three variables, or do not deploy publicly.

## 5. Local development with the function

`ng serve` alone does not run `/api`. To exercise the Coach page locally:

```bash
npm i -g vercel
vercel link
vercel env pull .env      # pulls the same variables Vercel uses
vercel dev
```

If `vercel dev` misbehaves with the Angular dev server, run them separately:
`vercel dev --listen 3000` for the functions and `ng serve --proxy-config
proxy.conf.json` for the app, proxying `/api` to port 3000.

## Verifying a deploy

```bash
# SPA deep links resolve rather than 404
curl -I https://<app>.vercel.app/rotation

# The coach rejects anonymous callers
curl -s -o /dev/null -w '%{http_code}\n' -X POST https://<app>.vercel.app/api/coach \
  -H 'Content-Type: application/json' -d '{"messages":[]}'
# expect 401
```

In the app: sign in, tick something on the Rotation page, then load the app in
a second browser and confirm the change is there. Send the coach a message and
confirm the reply streams in rather than appearing all at once.

To confirm prompt caching is working, check the function logs for
`cache_read_input_tokens` on the second turn of a conversation — a persistent
zero means something volatile has crept above the cache breakpoint in
`api/coach.ts`.

## Rotating keys

- **Anthropic** — revoke in the Anthropic console, create a new key, update it
  in Vercel, redeploy.
- **Supabase anon key** — Project Settings → API → rotate, update in Vercel,
  redeploy. Existing sessions survive; the key is public anyway.
- **A user password** — Supabase Dashboard → Authentication → Users.

## Commands

| Command | What it does |
|---|---|
| `npm start` | Dev server on :4200 (regenerates env config first) |
| `npm run build` | Production build to `dist/grinder/browser` |
| `npm test` | Unit tests once (Vitest) |
| `npx tsc -p api/tsconfig.json --noEmit` | Type-check the serverless function |
| `npm run env` | Regenerate `environment.generated.ts` by hand |

Use the `npm` scripts rather than calling `ng` directly: `start`, `build`, and
`test` each regenerate `environment.generated.ts` first, and `postinstall`
creates it after a fresh `npm install`. Bare `npx ng test` skips that step and
fails on a clean checkout — run `npm run env` first if you need it.
