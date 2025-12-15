-- HomeCrew Supabase Schema (MVP)
create extension if not exists "pgcrypto";

create table if not exists public.families (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  timezone text default 'America/New_York',
  owner_user_id uuid not null references auth.users(id) on delete cascade,
  subscription_status text default 'inactive',
  created_at timestamptz not null default now()
);

create table if not exists public.family_members (
  family_id uuid references public.families(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  role text not null check (role in ('parent','kid')),
  pin_hash text,
  display_name text,
  created_at timestamptz not null default now(),
  primary key (family_id, user_id)
);

create table if not exists public.chores (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  title text not null,
  description text,
  est_minutes int default 5,
  difficulty int default 1 check (difficulty between 1 and 3),
  recurrence_rule text,
  created_by uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.assignments (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  chore_id uuid not null references public.chores(id) on delete cascade,
  assignee_user_id uuid not null references auth.users(id) on delete cascade,
  scheduled_date date not null,
  status text not null default 'pending' check (status in ('pending','submitted','approved','rejected')),
  submission_note text,
  submitted_at timestamptz,
  approved_at timestamptz,
  approved_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create table if not exists public.rewards (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  title text not null,
  description text,
  cost_points int not null default 100 check (cost_points >= 0),
  created_by uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.points_ledger (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  delta int not null,
  reason text,
  meta jsonb,
  created_at timestamptz not null default now()
);

create or replace view public.point_balances as
select family_id, user_id, coalesce(sum(delta),0)::int as balance
from public.points_ledger
group by family_id, user_id;

alter table public.families enable row level security;
alter table public.family_members enable row level security;
alter table public.chores enable row level security;
alter table public.assignments enable row level security;
alter table public.rewards enable row level security;
alter table public.points_ledger enable row level security;

create policy "families_owner_read" on public.families
for select using (owner_user_id = auth.uid());

create policy "families_owner_write" on public.families
for all using (owner_user_id = auth.uid()) with check (owner_user_id = auth.uid());

create policy "members_read" on public.family_members
for select using (
  user_id = auth.uid()
  or family_id in (select id from public.families where owner_user_id = auth.uid())
);

create policy "members_owner_manage" on public.family_members
for all using (
  family_id in (select id from public.families where owner_user_id = auth.uid())
) with check (
  family_id in (select id from public.families where owner_user_id = auth.uid())
);

create policy "chores_read_family" on public.chores
for select using (
  family_id in (select family_id from public.family_members where user_id = auth.uid())
  or family_id in (select id from public.families where owner_user_id = auth.uid())
);

create policy "chores_owner_write" on public.chores
for all using (
  family_id in (select id from public.families where owner_user_id = auth.uid())
) with check (
  family_id in (select id from public.families where owner_user_id = auth.uid())
);

create policy "assignments_read" on public.assignments
for select using (
  assignee_user_id = auth.uid()
  or family_id in (select id from public.families where owner_user_id = auth.uid())
);

create policy "assignments_owner_write" on public.assignments
for all using (
  family_id in (select id from public.families where owner_user_id = auth.uid())
) with check (
  family_id in (select id from public.families where owner_user_id = auth.uid())
);

create policy "rewards_read_family" on public.rewards
for select using (
  family_id in (select family_id from public.family_members where user_id = auth.uid())
  or family_id in (select id from public.families where owner_user_id = auth.uid())
);

create policy "rewards_owner_write" on public.rewards
for all using (
  family_id in (select id from public.families where owner_user_id = auth.uid())
) with check (
  family_id in (select id from public.families where owner_user_id = auth.uid())
);

create policy "points_read" on public.points_ledger
for select using (
  user_id = auth.uid()
  or family_id in (select id from public.families where owner_user_id = auth.uid())
);

create policy "points_owner_write" on public.points_ledger
for all using (
  family_id in (select id from public.families where owner_user_id = auth.uid())
) with check (
  family_id in (select id from public.families where owner_user_id = auth.uid())
);
