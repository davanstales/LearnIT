create table if not exists public.user_progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  total_xp integer not null default 0 check (total_xp >= 0),
  completed_by_language jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_progress enable row level security;
revoke all on public.user_progress from anon;
grant select, insert, update on public.user_progress to authenticated;

create table if not exists public.user_roles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role text not null check (role in ('admin')),
  created_at timestamptz not null default now()
);
alter table public.user_roles enable row level security;
revoke all on public.user_roles from anon, authenticated;
grant select on public.user_roles to authenticated;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = (select auth.uid())
      and role = 'admin'
  );
$$;
revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

drop policy if exists "Users can read their own progress" on public.user_progress;
create policy "Users can read their own progress"
  on public.user_progress for select to authenticated
  using ((select auth.uid()) = user_id or (select public.is_admin()));
drop policy if exists "Users can create their own progress" on public.user_progress;
create policy "Users can create their own progress"
  on public.user_progress for insert to authenticated
  with check ((select auth.uid()) = user_id or (select public.is_admin()));
drop policy if exists "Users can update their own progress" on public.user_progress;
create policy "Users can update their own progress"
  on public.user_progress for update to authenticated
  using ((select auth.uid()) = user_id or (select public.is_admin()))
  with check ((select auth.uid()) = user_id or (select public.is_admin()));

drop policy if exists "Users can read their own admin role" on public.user_roles;
create policy "Users can read their own admin role"
  on public.user_roles for select to authenticated
  using ((select auth.uid()) = user_id);

create table if not exists public.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  display_name text not null,
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
revoke all on public.profiles from anon;
grant select on public.profiles to authenticated;
drop policy if exists "Users and admins can read profiles" on public.profiles;
create policy "Users and admins can read profiles"
  on public.profiles for select to authenticated
  using ((select auth.uid()) = user_id or (select public.is_admin()));

create or replace function public.sync_profile_from_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (user_id, email, display_name)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(
      nullif(new.raw_user_meta_data ->> 'username', ''),
      nullif(split_part(coalesce(new.email, ''), '@', 1), ''),
      'Explorer'
    )
  )
  on conflict (user_id) do update
  set email = excluded.email,
      display_name = excluded.display_name;
  return new;
end;
$$;

drop trigger if exists sync_profile_after_auth_user_change on auth.users;
create trigger sync_profile_after_auth_user_change
  after insert or update on auth.users
  for each row execute function public.sync_profile_from_auth_user();

insert into public.profiles (user_id, email, display_name)
select
  id,
  coalesce(email, ''),
  coalesce(
    nullif(raw_user_meta_data ->> 'username', ''),
    nullif(split_part(coalesce(email, ''), '@', 1), ''),
    'Explorer'
  )
from auth.users
on conflict (user_id) do update
set email = excluded.email,
    display_name = excluded.display_name;

create table if not exists public.lesson_overrides (
  language_key text primary key,
  challenge_titles jsonb not null,
  sentences jsonb not null,
  updated_by uuid not null references auth.users (id),
  updated_at timestamptz not null default now()
);
alter table public.lesson_overrides enable row level security;
revoke all on public.lesson_overrides from anon;
grant select, insert, update on public.lesson_overrides to authenticated;
drop policy if exists "Signed-in learners can read lesson overrides" on public.lesson_overrides;
create policy "Signed-in learners can read lesson overrides"
  on public.lesson_overrides for select to authenticated
  using (true);
drop policy if exists "Admins can create lesson overrides" on public.lesson_overrides;
create policy "Admins can create lesson overrides"
  on public.lesson_overrides for insert to authenticated
  with check ((select public.is_admin()) and (select auth.uid()) = updated_by);
drop policy if exists "Admins can update lesson overrides" on public.lesson_overrides;
create policy "Admins can update lesson overrides"
  on public.lesson_overrides for update to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()) and (select auth.uid()) = updated_by);
