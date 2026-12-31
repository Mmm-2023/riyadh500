-- W7d retention.
-- Deletes voter accounts that have been inactive for 24 months.
-- A function only. It is NOT scheduled. No cron job is created, and nothing is deleted when this migration is applied.
-- Running it later is a manual decision.
-- Inactive means the later of last sign-in and account creation is more than 24 months ago.
-- Deleting the auth user also deletes that user's votes, because user_votes.user_id cascades on delete.

create or replace function public.delete_inactive_voter_accounts()
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  removed integer;
begin
  delete from auth.users u
  where greatest(coalesce(u.last_sign_in_at, u.created_at), u.created_at) < now() - interval '24 months';
  get diagnostics removed = row_count;
  return removed;
end;
$$;

revoke all on function public.delete_inactive_voter_accounts() from public, anon, authenticated;
