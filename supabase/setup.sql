-- Portfolio database: tables, access rules and image storage.
-- Paste into the Supabase SQL editor and run once, then run seed.sql.
-- Visitors can read published content and send a message. Only people listed
-- in private.admins can change anything or read messages.

begin;

-- ---------- Who is an admin ----------
create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to anon, authenticated;

create table private.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table private.admins enable row level security;
revoke all on private.admins from public, anon, authenticated;

-- Runs with its owner's rights so it can read private.admins, and only ever
-- answers for the person asking.
create function private.is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from private.admins where user_id = (select auth.uid()))
$$;
revoke all on function private.is_admin() from public;
grant execute on function private.is_admin() to anon, authenticated;

create function private.touch() returns trigger
language plpgsql set search_path = ''
as $$ begin new.updated_at := now(); return new; end $$;
revoke all on function private.touch() from public;

-- ---------- Content ----------
create table public.profile (
  id smallint primary key default 1 check (id = 1),
  tagline text not null,
  tagline_more text not null default '',
  hero_text text not null,
  about text[] not null default '{}',
  projects_intro text not null default '',
  cgpa text not null default '',
  graduation text not null default '',
  email text not null,
  github_url text not null default '',
  linkedin_url text not null default '',
  resume_url text not null default '',
  updated_at timestamptz not null default now()
);

create table public.projects (
  id bigint generated always as identity primary key,
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (title <> ''),
  meta text not null default '',
  categories text[] not null default '{}' check (categories <@ array['ai', 'fullstack']),
  cover_url text not null default '',
  logo_url text not null default '',
  live_url text not null default '',
  github_url text not null default '',
  page_url text not null default '',
  card_text text not null default '',
  card_tech text not null default '',
  cover_alt text not null default '',
  subtitle text not null default '',
  facts text[] not null default '{}',
  architecture_intro text not null default '',
  architecture text[] not null default '{}',
  overview text[] not null default '{}',
  workflow text[] not null default '{}',
  details text[] not null default '{}',
  stack text[] not null default '{}',
  gallery text[] not null default '{}',
  position integer not null default 0,
  published boolean not null default false,
  updated_at timestamptz not null default now()
);

create table public.skill_groups (
  id bigint generated always as identity primary key,
  title text not null check (title <> ''),
  items text[] not null default '{}',
  position integer not null default 0,
  published boolean not null default false,
  updated_at timestamptz not null default now()
);

create table public.experiences (
  id bigint generated always as identity primary key,
  title text not null check (title <> ''),
  organization text not null default '',
  period text not null default '',
  points text[] not null default '{}',
  link_url text not null default '',
  link_label text not null default '',
  position integer not null default 0,
  published boolean not null default false,
  updated_at timestamptz not null default now()
);

create table public.education (
  id bigint generated always as identity primary key,
  title text not null check (title <> ''),
  course text not null default '',
  period text not null default '',
  score text not null default '',
  score_label text not null default '',
  position integer not null default 0,
  published boolean not null default false,
  updated_at timestamptz not null default now()
);

create table public.certificates (
  id bigint generated always as identity primary key,
  title text not null check (title <> ''),
  meta text not null default '',
  description text not null default '',
  image_url text not null default '',
  second_image_url text not null default '',
  badge_url text not null default '',
  position integer not null default 0,
  published boolean not null default false,
  updated_at timestamptz not null default now()
);

create table public.events (
  id bigint generated always as identity primary key,
  title text not null check (title <> ''),
  description text not null default '',
  image_url text not null default '',
  position integer not null default 0,
  published boolean not null default false,
  updated_at timestamptz not null default now()
);

-- Same rules for every list: published rows are public, admins do the rest.
do $$
declare t text;
begin
  foreach t in array array['profile', 'projects', 'skill_groups', 'experiences', 'education', 'certificates', 'events'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from public, anon, authenticated', t);
    execute format('grant select on public.%I to anon', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('create trigger touch before update on public.%I for each row execute function private.touch()', t);
    if t = 'profile' then
      execute 'create policy "Anyone can read the profile" on public.profile for select to anon, authenticated using (true)';
    else
      execute format('create policy "Anyone can read published rows" on public.%I for select to anon using (published)', t);
      execute format('create policy "Signed-in people read published rows, admins read all" on public.%I for select to authenticated using (published or (select private.is_admin()))', t);
    end if;
    execute format('create policy "Admins add" on public.%I for insert to authenticated with check ((select private.is_admin()))', t);
    execute format('create policy "Admins change" on public.%I for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()))', t);
    execute format('create policy "Admins delete" on public.%I for delete to authenticated using ((select private.is_admin()))', t);
  end loop;
end $$;

-- ---------- Messages from the contact form ----------
create table public.messages (
  id bigint generated always as identity primary key,
  name text not null check (char_length(btrim(name)) between 1 and 100),
  email text not null check (char_length(email) <= 200 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  subject text not null check (char_length(btrim(subject)) between 1 and 200),
  message text not null check (char_length(btrim(message)) between 1 and 5000),
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);
create index messages_created_at_idx on public.messages (created_at desc);
alter table public.messages enable row level security;
revoke all on public.messages from public, anon, authenticated;
grant insert (name, email, subject, message) on public.messages to anon, authenticated;
grant select, delete on public.messages to authenticated;
grant update (is_read) on public.messages to authenticated;

create policy "Anyone can send a message" on public.messages for insert to anon, authenticated with check (not is_read);
create policy "Admins read messages" on public.messages for select to authenticated using ((select private.is_admin()));
create policy "Admins mark messages" on public.messages for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "Admins delete messages" on public.messages for delete to authenticated using ((select private.is_admin()));

-- Slows down spam: 3 messages per address in 10 minutes, 40 in total per hour.
create function private.limit_messages() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if (select count(*) from public.messages where created_at > now() - interval '1 hour') >= 40
    or (select count(*) from public.messages where lower(email) = lower(new.email) and created_at > now() - interval '10 minutes') >= 3
  then
    raise exception 'Too many messages. Please try again later.' using errcode = 'P0001';
  end if;
  return new;
end $$;
revoke all on function private.limit_messages() from public;
create trigger limit_messages before insert on public.messages for each row execute function private.limit_messages();

-- ---------- Functions the website calls ----------
-- Everything the public site shows, in one request. Row rules still apply, and
-- the filter keeps drafts out even when an admin is signed in.
create function public.get_portfolio() returns jsonb
language sql stable security invoker set search_path = ''
as $$
  select jsonb_build_object(
    'profile', (select to_jsonb(p) - 'id' - 'updated_at' from public.profile p),
    'projects', (select coalesce(jsonb_agg(to_jsonb(t) - 'updated_at' order by t.position, t.id), '[]') from public.projects t where t.published),
    'skill_groups', (select coalesce(jsonb_agg(to_jsonb(t) - 'updated_at' order by t.position, t.id), '[]') from public.skill_groups t where t.published),
    'experiences', (select coalesce(jsonb_agg(to_jsonb(t) - 'updated_at' order by t.position, t.id), '[]') from public.experiences t where t.published),
    'education', (select coalesce(jsonb_agg(to_jsonb(t) - 'updated_at' order by t.position, t.id), '[]') from public.education t where t.published),
    'certificates', (select coalesce(jsonb_agg(to_jsonb(t) - 'updated_at' order by t.position, t.id), '[]') from public.certificates t where t.published),
    'events', (select coalesce(jsonb_agg(to_jsonb(t) - 'updated_at' order by t.position, t.id), '[]') from public.events t where t.published)
  )
$$;
revoke all on function public.get_portfolio() from public;
grant execute on function public.get_portfolio() to anon, authenticated;

create function public.am_i_admin() returns boolean
language sql stable security invoker set search_path = ''
as $$ select private.is_admin() $$;
revoke all on function public.am_i_admin() from public, anon;
grant execute on function public.am_i_admin() to authenticated;

-- ---------- Uploads ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 8388608, array['image/webp', 'image/png', 'image/jpeg', 'application/pdf']);

create policy "Admins see media" on storage.objects for select to authenticated using (bucket_id = 'media' and (select private.is_admin()));
create policy "Admins upload media" on storage.objects for insert to authenticated with check (bucket_id = 'media' and (select private.is_admin()));
create policy "Admins replace media" on storage.objects for update to authenticated using (bucket_id = 'media' and (select private.is_admin())) with check (bucket_id = 'media' and (select private.is_admin()));
create policy "Admins delete media" on storage.objects for delete to authenticated using (bucket_id = 'media' and (select private.is_admin()));

commit;
