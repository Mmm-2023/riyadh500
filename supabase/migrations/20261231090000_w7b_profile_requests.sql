-- W7b profile privacy.
-- Correction and removal requests for profiles. Stored only. Nothing sends email.
-- Requests are keyed by profile slug, so example profiles and later real profiles use the same route.
-- A profile with an open request is hidden on the public site while the request is under review.
-- This migration does not change any leaders row and does not publish anything.

create table public.profile_requests (
  id uuid primary key default gen_random_uuid(),
  leader_slug text not null,
  request_type text not null,
  details text not null,
  contact_email text not null,
  status text not null default 'open',
  created_at timestamptz not null default now(),
  constraint profile_requests_slug_check check (leader_slug ~ '^[a-z0-9-]{1,80}$'),
  constraint profile_requests_type_check check (request_type in ('correct', 'remove')),
  constraint profile_requests_details_len check (char_length(details) between 1 and 1000),
  constraint profile_requests_email_check check (
    contact_email = lower(contact_email)
    and contact_email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
  ),
  constraint profile_requests_status_check check (status in ('open', 'closed'))
);

alter table public.profile_requests enable row level security;

create or replace function public.profile_requests_force_open()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.status := 'open';
  new.contact_email := lower(new.contact_email);
  return new;
end;
$$;

create trigger profile_requests_force_open
  before insert on public.profile_requests
  for each row
  execute function public.profile_requests_force_open();

-- Anyone, signed in or not, may file a request. Nobody public can read requests.
create policy profile_requests_insert
  on public.profile_requests
  for insert
  to anon, authenticated
  with check (status = 'open');

revoke all on public.profile_requests from anon, authenticated;
grant insert on public.profile_requests to anon, authenticated;
revoke all on function public.profile_requests_force_open() from public, anon, authenticated;

-- Only the slugs of profiles with an open request. No request details, no contact emails.
create or replace view public.hidden_profile_slugs
with (security_invoker = false) as
select distinct leader_slug
from public.profile_requests
where status = 'open';

revoke all on public.hidden_profile_slugs from public, anon, authenticated;
grant select on public.hidden_profile_slugs to anon, authenticated;

-- Nomination free text is moderated before it can be shown anywhere.
alter table public.nominations
  add column if not exists moderation_status text not null default 'pending';

alter table public.nominations
  add constraint nominations_moderation_status_check
  check (moderation_status in ('pending', 'approved', 'rejected'));

-- Force every nomination's free text to start as pending moderation.
create or replace function public.nominations_force_moderation()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.moderation_status := 'pending';
  return new;
end;
$$;

create trigger nominations_force_moderation
  before insert on public.nominations
  for each row
  execute function public.nominations_force_moderation();

revoke all on function public.nominations_force_moderation() from public, anon, authenticated;
