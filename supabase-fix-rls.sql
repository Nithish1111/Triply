-- Fix infinite recursion in RLS policies
-- Safe to run multiple times

-- 1. Drop ALL existing policies on every table
do $$
declare
  pol record;
begin
  for pol in
    select policyname, tablename
    from pg_policies
    where tablename in ('trips','trip_members','destination_votes','expenses')
  loop
    execute format('drop policy if exists %I on %I', pol.policyname, pol.tablename);
  end loop;
end$$;

-- 2. Create a security definer function (bypasses RLS — no recursion)
create or replace function get_my_trip_ids()
returns setof uuid
language sql
security definer
stable
as $$
  select trip_id from trip_members where user_id = auth.uid();
$$;

-- 3. Recreate all policies cleanly

-- TRIPS
create policy "View trips"
  on trips for select using (true);

create policy "Create trips"
  on trips for insert
  with check (auth.uid() = created_by);

create policy "Update trips"
  on trips for update
  using (created_by = auth.uid());

-- TRIP MEMBERS
create policy "View trip members"
  on trip_members for select
  using (trip_id in (select get_my_trip_ids()));

create policy "Join trips"
  on trip_members for insert
  with check (auth.uid() = user_id);

create policy "Update own membership"
  on trip_members for update
  using (auth.uid() = user_id);

-- DESTINATION VOTES
create policy "View votes"
  on destination_votes for select
  using (trip_id in (select get_my_trip_ids()));

create policy "Cast votes"
  on destination_votes for insert
  with check (
    auth.uid() = user_id
    and trip_id in (select get_my_trip_ids())
  );

create policy "Update own votes"
  on destination_votes for update
  using (auth.uid() = user_id);

-- EXPENSES
create policy "View expenses"
  on expenses for select
  using (trip_id in (select get_my_trip_ids()));

create policy "Log expenses"
  on expenses for insert
  with check (trip_id in (select get_my_trip_ids()));
