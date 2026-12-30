-- RayneOps UAE Real Estate Research Initiative — initial schema
-- Apply with the Supabase CLI (`supabase db push`) or paste into the SQL editor.
--
-- Access model
--   * Public visitors NEVER touch these tables directly. There are no anon
--     policies. Public submissions and analytics are written by Next.js API
--     routes using the service-role key (server only), after validation.
--   * Admins sign in with Supabase Auth. A user is an admin only if a row
--     exists in public.admin_users. RLS (public.is_admin()) lets admins read
--     everything and update beta applications.

create extension if not exists pgcrypto;

-- ── Admin allow-list ────────────────────────────────────────
create table if not exists public.admin_users (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  email      text not null,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid());
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

-- ── Research questionnaire ──────────────────────────────────
create table if not exists public.research_submissions (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  agency_name   text not null,
  website       text,
  emirate       text not null,
  respondent_role text not null,
  agency_size   text not null,
  contact_email text,
  answers       jsonb not null,
  consent       boolean not null default false,
  session_id    text,
  source        text,
  medium        text,
  campaign      text,
  referrer_host text,
  landing_path  text
);
create index if not exists research_submissions_created_idx on public.research_submissions (created_at desc);
create index if not exists research_submissions_emirate_idx on public.research_submissions (emirate);

-- ── Founding beta applications ──────────────────────────────
create table if not exists public.beta_applications (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  status        text not null default 'new'
                check (status in ('new','reviewing','shortlisted','waitlisted','accepted','declined')),
  admin_notes   text,
  reviewed_at   timestamptz,
  agency_name   text not null,
  website       text,
  emirate       text not null,
  agency_size   text not null,
  contact_name  text not null,
  contact_role  text,
  email         text not null,
  answers       jsonb not null,
  consent       boolean not null default false,
  session_id    text,
  source        text,
  medium        text,
  campaign      text,
  referrer_host text,
  landing_path  text
);
create index if not exists beta_applications_created_idx on public.beta_applications (created_at desc);
create index if not exists beta_applications_status_idx on public.beta_applications (status);
create index if not exists beta_applications_email_idx on public.beta_applications (lower(email));

-- ── Analytics (consent-gated, no IP addresses stored) ───────
create table if not exists public.analytics_sessions (
  id            text primary key,
  first_seen    timestamptz not null default now(),
  last_seen     timestamptz not null default now(),
  landing_path  text,
  referrer_host text,
  source        text,
  medium        text,
  campaign      text,
  term          text,
  content       text,
  device_type   text
);
create index if not exists analytics_sessions_first_seen_idx on public.analytics_sessions (first_seen desc);
create index if not exists analytics_sessions_source_idx on public.analytics_sessions (source);

create table if not exists public.analytics_events (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  session_id  text not null,
  event_name  text not null,
  path        text,
  properties  jsonb not null default '{}'::jsonb
);
create index if not exists analytics_events_created_idx on public.analytics_events (created_at desc);
create index if not exists analytics_events_name_created_idx on public.analytics_events (event_name, created_at desc);
create index if not exists analytics_events_session_idx on public.analytics_events (session_id);

-- ── Row Level Security ──────────────────────────────────────
alter table public.admin_users          enable row level security;
alter table public.research_submissions enable row level security;
alter table public.beta_applications    enable row level security;
alter table public.analytics_sessions   enable row level security;
alter table public.analytics_events     enable row level security;

-- Signed-in users may read only their own admin row (used for the login check).
create policy "admin_users: read own row" on public.admin_users
  for select to authenticated using (user_id = auth.uid());

create policy "research: admins read" on public.research_submissions
  for select to authenticated using (public.is_admin());

create policy "beta: admins read" on public.beta_applications
  for select to authenticated using (public.is_admin());
create policy "beta: admins update" on public.beta_applications
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "sessions: admins read" on public.analytics_sessions
  for select to authenticated using (public.is_admin());
create policy "events: admins read" on public.analytics_events
  for select to authenticated using (public.is_admin());

-- No insert/delete policies for anon or authenticated: writes happen only via
-- the service-role key, which bypasses RLS and never reaches the browser.

-- ── Granting the first admin ────────────────────────────────
-- 1. Create the user in Supabase → Authentication → Users (email + password).
-- 2. Run (replace the email):
--    insert into public.admin_users (user_id, email)
--    select id, email from auth.users where email = 'you@example.com';
