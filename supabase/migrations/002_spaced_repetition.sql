-- Grinder — migration 002: spaced repetition (PLAN_v2.md)
--
-- Run this if you already ran the original schema.sql against a live
-- Supabase project (schema.sql's `create table if not exists` only creates
-- missing tables — it does not add columns to ones that already exist).
--
-- If you have NOT run schema.sql yet, skip this file entirely: schema.sql
-- already includes everything below for a fresh install.
--
-- Safe to re-run: every statement is guarded.

alter table public.rotation_items
  add column if not exists needed_help boolean not null default false,
  add column if not exists review_track text,
  add column if not exists review_stage int,
  add column if not exists review_next_date date,
  add column if not exists review_graduated boolean;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'rotation_items_review_track_check'
  ) then
    alter table public.rotation_items
      add constraint rotation_items_review_track_check
      check (review_track in ('normal', 'accelerated'));
  end if;
end $$;

alter table public.problems
  add column if not exists review_track text,
  add column if not exists review_stage int,
  add column if not exists review_next_date date,
  add column if not exists review_graduated boolean;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'problems_review_track_check'
  ) then
    alter table public.problems
      add constraint problems_review_track_check
      check (review_track in ('normal', 'accelerated'));
  end if;
end $$;

-- cold_solved is superseded by the review_* columns above (PLAN_v2.md's
-- formal spaced-repetition system replaces the old ad-hoc cold-resolve
-- widget). Existing values carry no information the new system needs, so
-- this drops the column rather than leaving it dead.
alter table public.problems drop column if exists cold_solved;
