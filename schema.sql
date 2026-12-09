-- Nūr game: database setup for Supabase.
-- Run this whole file in your Supabase project: SQL Editor > New query > paste > Run.
-- It is safe to run again after an update: it keeps your players, settings and admins.

create table if not exists public.settings (
  id int primary key default 1 check (id = 1),
  game_code text not null default 'NUR123',
  max_level int not null default 100 check (max_level between 1 and 100),
  unverified_max int not null default 6 check (unverified_max between 1 and 100)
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
  best int not null default 0,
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
-- Added in update 8: story chapters, for example {"yusuf": {"0": 3, "1": 2}}.
alter table public.players add column if not exists story jsonb not null default '{}'::jsonb;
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

-- The admin changes a player: verify, block, rename or reset progress, stories included (added in update 4, story in update 8).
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
    stats = coalesce(p_patch->'stats', stats),
    story = coalesce(p_patch->'story', story)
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

drop function if exists public.record_level(int, int, int, int);
-- Added in update 9: demo limits. The admin turns them on in Settings (stored in settings.app):
-- demoOn, demoLevels (levels per subject), demoChapters (chapters per story), demoExempt (player ids).
-- Returns true when this player may NOT save item p_n (counted from 1) of kind 'level' or 'chapter'. Admins are never limited.
create or replace function public.demo_locked(p_kind text, p_n int) returns boolean
language plpgsql stable security definer set search_path = public as $$
declare a jsonb; lim int;
begin
  select coalesce(app, '{}'::jsonb) into a from settings where id = 1;
  if coalesce((a ->> 'demoOn')::boolean, false) is not true then return false; end if;
  if public.is_admin() then return false; end if;
  if jsonb_typeof(a -> 'demoExempt') = 'array' and (a -> 'demoExempt') ? (auth.uid())::text then return false; end if;
  lim := case when p_kind = 'chapter' then coalesce((a ->> 'demoChapters')::int, 2) else coalesce((a ->> 'demoLevels')::int, 5) end;
  return p_n > lim;
exception when others then return false;
end $$;
revoke all on function public.demo_locked(text, int) from public, anon;

-- Saves a finished level of one subject. The server checks order (inside that subject), the cap, verification and blocking.
create or replace function public.record_level(p_subject text, p_level int, p_secs int, p_moves int, p_stars int) returns public.players
language plpgsql security definer set search_path = public as $$
declare p players; s settings; cap int; old int; st int; k text;
begin
  select * into p from players where id = auth.uid() for update;
  if not found then raise exception 'not_joined'; end if;
  if p.blocked then raise exception 'blocked'; end if;
  if p_subject not in ('islamic','quran','arabic','hadith') then raise exception 'bad_subject'; end if;
  select * into s from settings where id = 1;
  cap := least(s.max_level, case when p.verified or public.is_admin() then 100 else s.unverified_max end);
  if p_level < 1 or p_level > cap then raise exception 'level_locked'; end if;
  if s.in_order and p_level > 1 and not (p.stats ? (p_subject || ':' || (p_level - 1))) then raise exception 'level_locked'; end if;
  if public.demo_locked('level', p_level) then raise exception 'demo_locked'; end if;
  k := p_subject || ':' || p_level;
  old := coalesce((p.stats -> k ->> 'st')::int, 0);
  st := greatest(old, least(3, greatest(1, p_stars)));
  update players set
    stats = stats || jsonb_build_object(k, jsonb_build_object('s', p_secs, 'm', p_moves, 'st', st)),
    play_seconds = play_seconds + least(greatest(p_secs, 0), 7200),
    last_active = now()
  where id = auth.uid();
  update players set
    best = (select count(*) from jsonb_object_keys(stats)),
    stars = coalesce((select sum(least(3, greatest(0, coalesce((v ->> 'st')::int, 0)))) from jsonb_each(stats) as e(k2, v)), 0)
  where id = auth.uid()
  returning * into p;
  return p;
end $$;

revoke all on function public.join_game(text, text, text, text), public.set_profile(text, text), public.get_rules(), public.record_level(text, int, int, int, int),
  public.is_admin(), public.admin_players(), public.admin_delete_user(uuid), public.check_code(text) from public, anon;
grant execute on function public.join_game(text, text, text, text), public.set_profile(text, text), public.get_rules(), public.record_level(text, int, int, int, int),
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

-- Added in update 5: the admin settings panel and tester feedback.
-- Settings for the whole app (subjects, hints, languages, feedback options and more), saved by the admin panel.
alter table public.settings add column if not exists app jsonb not null default '{}'::jsonb;

-- Everyone, even before signing in, reads the app settings so the game can show the right options.
create or replace function public.get_app_settings() returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(app, '{}'::jsonb) from settings where id = 1
$$;

create or replace function public.admin_save_app_settings(p_app jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare r jsonb;
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  if p_app is null or jsonb_typeof(p_app) <> 'object' or pg_column_size(p_app) > 20000 then raise exception 'bad_settings'; end if;
  update settings set app = p_app where id = 1 returning app into r;
  return r;
end $$;

-- Feedback from testers and players: a message, a type, an optional rating and what they were doing.
create table if not exists public.feedback (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  user_id uuid references auth.users on delete set null,
  nickname text not null default '' check (char_length(nickname) <= 40),
  category text not null check (category in ('bug','hard','easy','idea','content','other','rate')),
  rating int check (rating between 1 and 5),
  message text not null default '' check (char_length(message) <= 4000),
  context jsonb not null default '{}'::jsonb,
  status text not null default 'new' check (status in ('new','read','done')),
  admin_note text not null default '' check (char_length(admin_note) <= 1000)
);
create index if not exists feedback_created_idx on public.feedback (created_at desc);

-- Added in update 6: pictures with feedback. Each entry is a file path in the "feedback-images" storage bucket.
alter table public.feedback add column if not exists images text[] not null default '{}';
alter table public.feedback drop constraint if exists feedback_images_check;
alter table public.feedback add constraint feedback_images_check check (cardinality(images) <= 4);

-- Anyone can send feedback, signed in or not. The server checks the type, the length and how often.
-- Signed-in players can add up to 4 pictures they uploaded to their own folder of the "feedback-images" bucket.
drop function if exists public.submit_feedback(text, int, text, text, jsonb);
create or replace function public.submit_feedback(p_category text, p_rating int default null, p_message text default '',
  p_nick text default '', p_context jsonb default '{}'::jsonb, p_images text[] default '{}') returns bigint
language plpgsql security definer set search_path = public as $$
declare fid bigint; uid uuid := auth.uid(); recent int; nick text; imgs text[];
begin
  -- Keep only paths inside the sender's own folder, such as '<user id>/2026-12/abc123.jpg'. Visitors who are not signed in cannot add pictures.
  select coalesce(array_agg(p), '{}') into imgs from (
    select p from unnest(coalesce(p_images, '{}')) as p
    where uid is not null and p ~ ('^' || uid::text || '/[0-9]{4}-[0-9]{2}/[A-Za-z0-9]{6,40}\.(jpe?g|png|webp)$')
    limit 4) s;
  if p_category is null or p_category not in ('bug','hard','easy','idea','content','other','rate') then raise exception 'bad_category'; end if;
  p_message := left(trim(coalesce(p_message, '')), 4000);
  if p_category <> 'rate' and char_length(p_message) < 3 then raise exception 'too_short'; end if;
  if p_rating is not null and p_rating not between 1 and 5 then p_rating := null; end if;
  if p_context is null or jsonb_typeof(p_context) <> 'object' or pg_column_size(p_context) > 4000 then p_context := '{}'::jsonb; end if;
  -- At most 30 messages an hour for each player, and 200 an hour in total from visitors who are not signed in.
  if uid is not null then
    select count(*) into recent from feedback where user_id = uid and created_at > now() - interval '1 hour';
    if recent >= 30 then raise exception 'rate_limited'; end if;
  else
    select count(*) into recent from feedback where user_id is null and created_at > now() - interval '1 hour';
    if recent >= 200 then raise exception 'rate_limited'; end if;
  end if;
  select nickname into nick from players where id = uid;
  insert into feedback (user_id, nickname, category, rating, message, context, images)
  values (uid, coalesce(nick, left(trim(coalesce(p_nick, '')), 40)), p_category, p_rating, p_message, p_context, imgs)
  returning id into fid;
  return fid;
end $$;

revoke all on function public.get_app_settings(), public.admin_save_app_settings(jsonb),
  public.submit_feedback(text, int, text, text, jsonb, text[]) from public;
grant execute on function public.get_app_settings(), public.submit_feedback(text, int, text, text, jsonb, text[]) to anon, authenticated;
grant execute on function public.admin_save_app_settings(jsonb) to authenticated;
grant select, insert, update, delete on public.feedback to authenticated;

-- Only admins can read, change, import or delete feedback.
alter table public.feedback enable row level security;
drop policy if exists "admins read feedback" on public.feedback;
create policy "admins read feedback" on public.feedback for select to authenticated using (public.is_admin());
drop policy if exists "admins add feedback" on public.feedback;
create policy "admins add feedback" on public.feedback for insert to authenticated with check (public.is_admin());
drop policy if exists "admins change feedback" on public.feedback;
create policy "admins change feedback" on public.feedback for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admins delete feedback" on public.feedback;
create policy "admins delete feedback" on public.feedback for delete to authenticated using (public.is_admin());

-- Added in update 6: a private storage bucket for feedback pictures (2 MB each at most, JPG, PNG or WebP).
-- Players upload only into a folder named after their own user id and see only their own files.
-- Admins see, and can delete, every picture. Nobody else can open them: the admin panel uses links that expire.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('feedback-images', 'feedback-images', false, 2097152, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "nur players upload own feedback images" on storage.objects;
create policy "nur players upload own feedback images" on storage.objects for insert to authenticated
  with check (bucket_id = 'feedback-images' and (storage.foldername(name))[1] = (select auth.uid())::text);
drop policy if exists "nur players read own feedback images" on storage.objects;
create policy "nur players read own feedback images" on storage.objects for select to authenticated
  using (bucket_id = 'feedback-images' and ((storage.foldername(name))[1] = (select auth.uid())::text or public.is_admin()));
drop policy if exists "nur players delete own feedback images" on storage.objects;
create policy "nur players delete own feedback images" on storage.objects for delete to authenticated
  using (bucket_id = 'feedback-images' and ((storage.foldername(name))[1] = (select auth.uid())::text or public.is_admin()));

-- Added in update 8: fair progress. Each level is saved under its own id, "subject:number" (for example "quran:3"),
-- so a level finished in one subject no longer counts for the others. There is no cap at 20: up to 100 levels per subject.
-- players.best is now the NUMBER OF LEVELS FINISHED, and stars is the sum of the best stars of each level.
-- Story chapters are saved in players.story (record_story below).
alter table public.players drop constraint if exists players_best_check;
alter table public.settings drop constraint if exists settings_max_level_check;
alter table public.settings drop constraint if exists settings_unverified_max_check;
alter table public.settings add constraint settings_max_level_check check (max_level between 1 and 100);
alter table public.settings add constraint settings_unverified_max_check check (unverified_max between 1 and 100);
alter table public.settings alter column max_level set default 100;
-- Before this update, 20 meant "every level". Keep that meaning now that subjects have more levels.
update public.settings set max_level = 100 where id = 1 and max_level = 20;

-- Old saves used only a number ("3"). Give each one the subject the player had chosen, then count again.
update public.players p set stats = coalesce((
    select jsonb_object_agg(case when k ~ '^[0-9]+$' then p.subject || ':' || k else k end, v)
    from jsonb_each(p.stats) as e(k, v)), '{}'::jsonb)
  where exists (select 1 from jsonb_object_keys(p.stats) k where k ~ '^[0-9]+$');
update public.players p set
  best = (select count(*) from jsonb_object_keys(p.stats)),
  stars = coalesce((select sum(least(3, greatest(0, coalesce((v ->> 'st')::int, 0)))) from jsonb_each(p.stats) as e(k, v)), 0);


-- Saves a finished story chapter (chapters count from 0).
create or replace function public.record_story(p_story text, p_chapter int, p_stars int) returns public.players
language plpgsql security definer set search_path = public as $$
declare p players; old int;
begin
  select * into p from players where id = auth.uid() for update;
  if not found then raise exception 'not_joined'; end if;
  if p.blocked then raise exception 'blocked'; end if;
  if p_story !~ '^[a-z0-9-]{1,30}$' or p_chapter not between 0 and 99 then raise exception 'bad_story'; end if;
  if public.demo_locked('chapter', p_chapter + 1) then raise exception 'demo_locked'; end if;
  old := coalesce((p.story -> p_story ->> p_chapter::text)::int, 0);
  update players set
    story = jsonb_set(story, array[p_story], coalesce(story -> p_story, '{}'::jsonb) || jsonb_build_object(p_chapter::text, greatest(old, least(3, greatest(1, p_stars))))),
    last_active = now()
  where id = auth.uid()
  returning * into p;
  return p;
end $$;


revoke all on function public.record_story(text, int, int) from public, anon;
grant execute on function public.record_story(text, int, int) to authenticated;

-- Last step: make yourself an admin. First create your admin user in
-- Authentication > Users > Add user (email and password), then run this with your email:
-- insert into public.admins (user_id) select id from auth.users where email = 'you@example.com';
