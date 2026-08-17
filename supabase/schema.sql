-- Grinder — Supabase schema
--
-- Run once in the Supabase SQL editor (Dashboard > SQL Editor > New query).
-- Safe to re-run: everything is guarded with `if not exists` / `drop policy if exists`.
--
-- Note on naming: PLAN.md called the plan table `profiles`. It is `plans` here
-- because in Supabase `profiles` conventionally means per-user profile rows,
-- and the collision would be confusing next to auth.users.

-- ---------------------------------------------------------------- tables

create table if not exists public.plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  plan_name text not null check (plan_name in ('senior', 'test')),
  label text not null,
  is_active boolean not null default false,
  streak_count int not null default 0,
  last_active_date date,
  created_at timestamptz not null default now(),
  unique (user_id, plan_name)
);

-- Spaced repetition (PLAN_v2.md "Design A" — interval-based, two tracks).
-- Flattened onto both rotation_items (HLD/LLD review the item as a whole)
-- and problems (DSA reviews individual problems). review_track is null until
-- the row is first completed/solved; that's the "not yet in review" signal.
-- review_track/review_stage/review_next_date/review_graduated are added to
-- both tables below rather than pulled into a shared type — see
-- ReviewColumns in supabase-storage.adapter.ts for the flatten/unflatten.

create table if not exists public.rotation_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  plan_id uuid not null references public.plans (id) on delete cascade,
  rotation_number int not null,
  track text not null check (track in ('DSA', 'HLD', 'LLD')),
  title text not null,
  status text not null default 'not_started'
    check (status in ('not_started', 'in_progress', 'completed')),
  chapter_read boolean not null default false,
  reading_notes text,
  completed_at timestamptz,
  -- HLD/LLD only: did completing this take real effort? Decides the review
  -- track once it enters spaced repetition. DSA's equivalent lives on Problem.
  needed_help boolean not null default false,
  review_track text check (review_track in ('normal', 'accelerated')),
  review_stage int,
  review_next_date date,
  review_graduated boolean,
  unique (plan_id, rotation_number)
);

create table if not exists public.problems (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  rotation_item_id uuid not null references public.rotation_items (id) on delete cascade,
  slug text not null,
  title text not null,
  url text not null,
  difficulty text not null default 'medium'
    check (difficulty in ('easy', 'medium', 'hard')),
  solved boolean not null default false,
  needed_help boolean not null default false,
  review_track text check (review_track in ('normal', 'accelerated')),
  review_stage int,
  review_next_date date,
  review_graduated boolean,
  unique (rotation_item_id, slug)
);

create table if not exists public.star_stories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  plan_id uuid not null references public.plans (id) on delete cascade,
  title text not null,
  status text not null default 'not_written'
    check (status in ('not_written', 'draft', 'ready')),
  notes text not null default ''
);

create table if not exists public.revision_queue (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  plan_id uuid not null references public.plans (id) on delete cascade,
  rotation_item_id uuid not null references public.rotation_items (id) on delete cascade,
  added_at timestamptz not null default now(),
  unique (plan_id, rotation_item_id)
);

-- ---------------------------------------------------------------- indexes

create index if not exists rotation_items_plan_idx on public.rotation_items (plan_id, rotation_number);
create index if not exists problems_item_idx on public.problems (rotation_item_id);
create index if not exists star_stories_plan_idx on public.star_stories (plan_id);
create index if not exists revision_queue_plan_idx on public.revision_queue (plan_id);

-- ---------------------------------------------------------------- RLS
--
-- Every table carries user_id, so one policy shape covers all of them. The
-- app is single-user, but this is what stops a leaked anon key from being
-- read/write access to the data — the anon key is public by design.

alter table public.plans enable row level security;
alter table public.rotation_items enable row level security;
alter table public.problems enable row level security;
alter table public.star_stories enable row level security;
alter table public.revision_queue enable row level security;

drop policy if exists "own rows" on public.plans;
create policy "own rows" on public.plans
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists "own rows" on public.rotation_items;
create policy "own rows" on public.rotation_items
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists "own rows" on public.problems;
create policy "own rows" on public.problems
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists "own rows" on public.star_stories;
create policy "own rows" on public.star_stories
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists "own rows" on public.revision_queue;
create policy "own rows" on public.revision_queue
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- ---------------------------------------------------------------- notes
--
-- After running this:
--   1. Authentication > Sign In / Providers > disable "Allow new users to sign up".
--      This app has exactly one user; leaving signups on means anyone can
--      create an account (their RLS would isolate them, but they'd still be
--      able to burn your Anthropic budget through /api/coach).
--   2. Authentication > Users > "Add user" to create your account by hand.
--   3. The app seeds the 44 rotation items and 93 problems on first sign-in.
