-- Nūr game: database setup for Supabase.
-- Run this whole file in your Supabase project: SQL Editor > New query > paste > Run.
-- It is safe to run again after an update: it keeps your players, settings and admins.

create table if not exists public.settings (
  id int primary key default 1 check (id = 1),
  game_code text not null default 'NUR123',
  max_level int not null default 20 check (max_level between 1 and 20),
  unverified_max int not null default 6 check (unverified_max between 1 and 20)
);
insert into public.settings (id) values (1) on conflict do nothing;
alter table public.settings add column if not exists in_order boolean not null default true;

create table if not exists public.admins (
  user_id uuid primary key references auth.users on delete cascade
);

create table if not exists public.players (
  id uuid primary key references auth.users on delete cascade,
  nickname text not null check (char_length(nickname) between 2 and 20),
  verified boolean not null default false,
  blocked boolean not null default false,
  best int not null default 0 check (best between 0 and 20),
  stars int not null default 0,
  play_seconds int not null default 0,
  stats jsonb not null default '{}'::jsonb,
  avatar text not null default 'b1',
  subject text not null default 'islamic',
  created_at timestamptz not null default now(),
  last_active timestamptz not null default now()
);

-- Added in update 2: avatars and subjects (no effect on new installs).
alter table public.players add column if not exists avatar text not null default 'b1';
alter table public.players add column if not exists subject text not null default 'islamic';
alter table public.players drop constraint if exists players_avatar_check;
alter table public.players add constraint players_avatar_check check (avatar ~ '^[bg][1-6]$');
alter table public.players drop constraint if exists players_subject_check;
alter table public.players add constraint players_subject_check check (subject in ('islamic','quran','arabic','hadith'));

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from admins where user_id = auth.uid())
$$;

-- Checks the game code before anyone signs in, so wrong codes create no empty accounts.
create or replace function public.check_code(p_code text) returns boolean
language sql stable security definer set search_path = public as $$
  select upper(trim(coalesce(p_code, ''))) = (select upper(game_code) from settings where id = 1)
$$;

-- A signed-in player (guest or email account) joins with the game code, a nickname, an avatar and a subject.
drop function if exists public.join_game(text, text);
create or replace function public.join_game(p_code text, p_nick text, p_avatar text default 'b1', p_subject text default 'islamic') returns public.players
language plpgsql security definer set search_path = public as $$
declare p players;
begin
  if auth.uid() is null then raise exception 'no_session'; end if;
  if not public.check_code(p_code) then raise exception 'bad_code'; end if;
  if char_length(trim(p_nick)) not between 2 and 20 then raise exception 'bad_nick'; end if;
  if p_avatar !~ '^[bg][1-6]$' then p_avatar := 'b1'; end if;
  if p_subject not in ('islamic','quran','arabic','hadith') then p_subject := 'islamic'; end if;
  insert into players (id, nickname, avatar, subject) values (auth.uid(), trim(p_nick), p_avatar, p_subject)
  on conflict (id) do update set last_active = now()
  returning * into p;
  return p;
end $$;

-- A player changes their own avatar or subject.
create or replace function public.set_profile(p_avatar text default null, p_subject text default null) returns public.players
language plpgsql security definer set search_path = public as $$
declare p players;
begin
  update players set
    avatar = case when p_avatar ~ '^[bg][1-6]$' then p_avatar else avatar end,
    subject = case when p_subject in ('islamic','quran','arabic','hadith') then p_subject else subject end,
    last_active = now()
  where id = auth.uid()
  returning * into p;
  return p;
end $$;

-- The admin panel lists every account, including people who signed in but never joined.
create or replace function public.admin_players() returns table (
  id uuid, nickname text, avatar text, subject text, verified boolean, blocked boolean, best int, stars int,
  play_seconds int, stats jsonb, created_at timestamptz, last_active timestamptz, email text, is_anonymous boolean, joined boolean)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  return query
    select u.id, p.nickname, coalesce(p.avatar, 'b1'), coalesce(p.subject, 'islamic'), coalesce(p.verified, false), coalesce(p.blocked, false),
           coalesce(p.best, 0), coalesce(p.stars, 0), coalesce(p.play_seconds, 0), coalesce(p.stats, '{}'::jsonb),
           coalesce(p.created_at, u.created_at), coalesce(p.last_active, u.last_sign_in_at, u.created_at),
           u.email::text, coalesce(u.is_anonymous, false), p.id is not null
    from auth.users u left join players p on p.id = u.id
    where p.id is not null or not exists (select 1 from admins a where a.user_id = u.id)
    order by (p.id is not null) desc, coalesce(p.best, 0) desc, u.created_at desc;
end $$;

-- The admin changes a player: verify, block, rename or reset progress (added in update 4).
create or replace function public.admin_update_player(p_id uuid, p_patch jsonb) returns public.players
language plpgsql security definer set search_path = public as $$
declare p players;
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  update players set
    verified = coalesce((p_patch->>'verified')::boolean, verified),
    blocked = coalesce((p_patch->>'blocked')::boolean, blocked),
    nickname = case when char_length(trim(coalesce(p_patch->>'nickname',''))) between 2 and 20 then trim(p_patch->>'nickname') else nickname end,
    best = coalesce((p_patch->>'best')::int, best),
    stars = coalesce((p_patch->>'stars')::int, stars),
    play_seconds = coalesce((p_patch->>'play_seconds')::int, play_seconds),
    stats = coalesce(p_patch->'stats', stats)
  where id = p_id
  returning * into p;
  if p.id is null then raise exception 'player_not_found'; end if;
  return p;
end $$;

-- Deletes a player's account completely (never an admin).
create or replace function public.admin_delete_user(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  if exists (select 1 from admins where user_id = p_id) then
    -- An admin keeps their login: only their player profile and progress are removed.
    delete from players where id = p_id;
  else
    delete from auth.users where id = p_id;
  end if;
end $$;

-- What players may play: the level cap and the levels allowed before verification.
drop function if exists public.get_rules();
create or replace function public.get_rules() returns table (max_level int, unverified_max int, in_order boolean)
language sql stable security definer set search_path = public as $$
  select max_level, unverified_max, in_order from settings where id = 1
$$;

-- Saves a finished level. The server checks order, the cap, verification and blocking.
create or replace function public.record_level(p_level int, p_secs int, p_moves int, p_stars int) returns public.players
language plpgsql security definer set search_path = public as $$
declare p players; s settings; cap int; old int; st int;
begin
  select * into p from players where id = auth.uid() for update;
  if not found then raise exception 'not_joined'; end if;
  if p.blocked then raise exception 'blocked'; end if;
  select * into s from settings where id = 1;
  cap := least(s.max_level, case when p.verified or public.is_admin() then 20 else s.unverified_max end);
  if p_level < 1 or p_level > cap or (s.in_order and p_level > p.best + 1) then raise exception 'level_locked'; end if;
  old := coalesce((p.stats -> (p_level::text) ->> 'st')::int, 0);
  st := greatest(old, least(3, greatest(1, p_stars)));
  update players set
    best = greatest(best, p_level),
    stars = stars - old + st,
    play_seconds = play_seconds + least(greatest(p_secs, 0), 7200),
    stats = stats || jsonb_build_object(p_level::text, jsonb_build_object('s', p_secs, 'm', p_moves, 'st', st)),
    last_active = now()
  where id = auth.uid()
  returning * into p;
  return p;
end $$;

revoke all on function public.join_game(text, text, text, text), public.set_profile(text, text), public.get_rules(), public.record_level(int, int, int, int),
  public.is_admin(), public.admin_players(), public.admin_delete_user(uuid), public.check_code(text) from public, anon;
grant execute on function public.join_game(text, text, text, text), public.set_profile(text, text), public.get_rules(), public.record_level(int, int, int, int),
  public.is_admin(), public.admin_players(), public.admin_delete_user(uuid), public.admin_update_player(uuid, jsonb) to authenticated;
revoke execute on function public.admin_update_player(uuid, jsonb) from public, anon;
-- Newer Supabase projects do not give tables to signed-in users by default, so grant what the game reads.
grant select on public.players to authenticated;
grant select, update on public.settings to authenticated;
grant select on public.admins to authenticated;
grant execute on function public.check_code(text) to anon, authenticated;

alter table public.settings enable row level security;
alter table public.admins enable row level security;
alter table public.players enable row level security;

drop policy if exists "admins read settings" on public.settings;
create policy "admins read settings" on public.settings for select to authenticated using (public.is_admin());
drop policy if exists "admins change settings" on public.settings;
create policy "admins change settings" on public.settings for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "read own admin row" on public.admins;
create policy "read own admin row" on public.admins for select to authenticated using (user_id = auth.uid());

-- Signed-in players can read the player list for the leaderboard.
drop policy if exists "players readable" on public.players;
create policy "players readable" on public.players for select to authenticated using (true);
drop policy if exists "admins change players" on public.players;
create policy "admins change players" on public.players for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admins delete players" on public.players;
create policy "admins delete players" on public.players for delete to authenticated using (public.is_admin());

-- Last step: make yourself an admin. First create your admin user in
-- Authentication > Users > Add user (email and password), then run this with your email:
-- insert into public.admins (user_id) select id from auth.users where email = 'you@example.com';
