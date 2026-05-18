-- Run this in your Supabase SQL Editor (Dashboard > SQL Editor > New query)

-- TRIPS
create table if not exists trips (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  start_date date,
  end_date date,
  created_by uuid references auth.users(id) on delete cascade not null,
  invite_code text unique not null,
  destination text,
  created_at timestamptz default now()
);

-- TRIP MEMBERS
create table if not exists trip_members (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid references trips(id) on delete cascade not null,
  user_id uuid references auth.users(id) on delete cascade not null,
  budget_min numeric,
  budget_max numeric,
  interests text[] default '{}',
  joined_at timestamptz default now(),
  unique(trip_id, user_id)
);

-- DESTINATION VOTES
create table if not exists destination_votes (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid references trips(id) on delete cascade not null,
  user_id uuid references auth.users(id) on delete cascade not null,
  destination text not null,
  vote boolean not null,
  created_at timestamptz default now(),
  unique(trip_id, user_id, destination)
);

-- EXPENSES
create table if not exists expenses (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid references trips(id) on delete cascade not null,
  paid_by uuid references auth.users(id) on delete cascade not null,
  description text not null,
  amount numeric not null,
  split_type text not null default 'equal',
  splits jsonb default '{}',
  created_at timestamptz default now()
);

-- ROW LEVEL SECURITY
alter table trips enable row level security;
alter table trip_members enable row level security;
alter table destination_votes enable row level security;
alter table expenses enable row level security;

-- TRIPS policies
create policy "Members can view their trips"
  on trips for select
  using (
    exists (select 1 from trip_members where trip_members.trip_id = trips.id and trip_members.user_id = auth.uid())
    or trips.created_by = auth.uid()
  );

create policy "Auth users can create trips"
  on trips for insert
  with check (auth.uid() = created_by);

create policy "Anyone can view trip by invite code"
  on trips for select
  using (true);

create policy "Creator can update trip"
  on trips for update
  using (trips.created_by = auth.uid());

-- TRIP MEMBERS policies
create policy "Members can view trip members"
  on trip_members for select
  using (
    exists (select 1 from trip_members tm where tm.trip_id = trip_members.trip_id and tm.user_id = auth.uid())
  );

create policy "Auth users can join trips"
  on trip_members for insert
  with check (auth.uid() = user_id);

create policy "Members can update own profile"
  on trip_members for update
  using (auth.uid() = user_id);

-- DESTINATION VOTES policies
create policy "Members can view votes"
  on destination_votes for select
  using (
    exists (select 1 from trip_members where trip_members.trip_id = destination_votes.trip_id and trip_members.user_id = auth.uid())
  );

create policy "Members can cast votes"
  on destination_votes for insert
  with check (
    auth.uid() = user_id
    and exists (select 1 from trip_members where trip_members.trip_id = destination_votes.trip_id and trip_members.user_id = auth.uid())
  );

create policy "Members can update own votes"
  on destination_votes for update
  using (auth.uid() = user_id);

-- EXPENSES policies
create policy "Members can view expenses"
  on expenses for select
  using (
    exists (select 1 from trip_members where trip_members.trip_id = expenses.trip_id and trip_members.user_id = auth.uid())
  );

create policy "Members can log expenses"
  on expenses for insert
  with check (
    exists (select 1 from trip_members where trip_members.trip_id = expenses.trip_id and trip_members.user_id = auth.uid())
  );

-- Enable realtime for destination_votes
alter publication supabase_realtime add table destination_votes;
