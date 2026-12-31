-- W7c newsletter consent.
-- Adds consent records and double opt-in state to subscribers.
-- Existing rows, if any, stay unconfirmed. Nothing is sent by this migration.
-- No email is sent from the database. Sending stays disabled in the app until Michael decides.

alter table public.subscribers
  add column if not exists consent_at timestamptz,
  add column if not exists consent_text_version text,
  add column if not exists source_page text,
  add column if not exists status text not null default 'pending',
  add column if not exists confirm_token_hash text,
  add column if not exists confirmed_at timestamptz,
  add column if not exists unsubscribe_token_hash text;

alter table public.subscribers
  add constraint subscribers_status_check check (status in ('pending', 'confirmed'));

alter table public.subscribers
  add constraint subscribers_source_page_len check (source_page is null or char_length(source_page) <= 200);

-- Public sign-up may only create a pending row with a consent record. It cannot mark itself confirmed.
drop policy if exists subscribers_insert on public.subscribers;
create policy subscribers_insert
  on public.subscribers
  for insert
  to anon, authenticated
  with check (
    status = 'pending'
    and confirmed_at is null
    and consent_at is not null
    and consent_text_version is not null
    and source_page is not null
  );

revoke all on public.subscribers from anon, authenticated;
grant insert on public.subscribers to anon, authenticated;

-- One-click unsubscribe deletes the subscriber's data. Callable only with the token from the email.
-- Stores only token hashes, so the raw tokens are never kept.
create or replace function public.newsletter_unsubscribe(p_token text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  removed integer;
begin
  if p_token is null or char_length(p_token) < 32 then
    return false;
  end if;
  delete from public.subscribers
  where unsubscribe_token_hash = encode(extensions.digest(p_token, 'sha256'), 'hex');
  get diagnostics removed = row_count;
  return removed > 0;
end;
$$;

-- Confirm a double opt-in. Marks the row confirmed. Callable only with the token from the confirmation email.
create or replace function public.newsletter_confirm(p_token text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  changed integer;
begin
  if p_token is null or char_length(p_token) < 32 then
    return false;
  end if;
  update public.subscribers
  set status = 'confirmed', confirmed_at = now(), confirm_token_hash = null
  where confirm_token_hash = encode(extensions.digest(p_token, 'sha256'), 'hex')
    and status = 'pending';
  get diagnostics changed = row_count;
  return changed > 0;
end;
$$;

revoke all on function public.newsletter_unsubscribe(text) from public;
revoke all on function public.newsletter_confirm(text) from public;
grant execute on function public.newsletter_unsubscribe(text) to anon, authenticated;
grant execute on function public.newsletter_confirm(text) to anon, authenticated;
