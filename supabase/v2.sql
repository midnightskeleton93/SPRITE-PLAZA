-- FORTNITE PLAZA V2
-- Run in Supabase Dashboard > SQL Editor.

drop table if exists public.infinite_awards cascade;

create table if not exists public.infinite_award_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  award_key text not null,
  completed boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, award_key)
);

alter table public.infinite_award_progress enable row level security;

drop policy if exists "Users manage own Infinite award progress"
on public.infinite_award_progress;

create policy "Users manage own Infinite award progress"
on public.infinite_award_progress
for all to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);


create table if not exists public.sprite_collection (
  user_id uuid not null references auth.users(id) on delete cascade,
  item_key text not null,
  status text not null default 'none'
    check (status in ('none', 'obtained', 'mastered', 'lost')),
  updated_at timestamptz not null default now(),
  primary key (user_id, item_key)
);

alter table public.sprite_collection enable row level security;

drop policy if exists "Users manage own Sprite collection"
on public.sprite_collection;

create policy "Users manage own Sprite collection"
on public.sprite_collection
for all to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);


create index if not exists sprite_collection_user_id_idx
on public.sprite_collection(user_id);

create index if not exists infinite_award_progress_user_id_idx
on public.infinite_award_progress(user_id);
