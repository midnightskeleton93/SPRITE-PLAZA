-- Fortnite Plaza V2 migration
-- Run this in Supabase Dashboard > SQL Editor.
-- Uses auth.uid() and the existing public.profiles table.

create table if not exists public.infinite_awards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  award_name text not null check (char_length(trim(award_name)) between 1 and 120),
  completed boolean not null default false,
  created_at timestamptz not null default now(),
  unique (user_id, award_name)
);

alter table public.infinite_awards enable row level security;

drop policy if exists "Users can read their own Infinite awards" on public.infinite_awards;
create policy "Users can read their own Infinite awards"
on public.infinite_awards for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "Users can add their own Infinite awards" on public.infinite_awards;
create policy "Users can add their 
own Infinite awards"
on public.infinite_awards for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "Users can update their own Infinite awards" on public.infinite_awards;
create policy "Users can update their own Infinite awards"
on public.infinite_awards for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own Infinite awards" on public.infinite_awards;
create policy "Users can delete their own Infinite awards"
on public.infinite_awards for delete
to authenticated
using (auth.uid() = user_id);

create index if not exists infinite_awards_user_id_idx
on public.infinite_awards(user_id);

-- Important:
-- Do not allow users to assign themselves staff roles.
-- Staff role assignment must be performed by a trusted administrator.
-- Existing trade tables and their RLS policies are intentionally not modified.
