-- Rollback: drop cleanup function and log table.
drop function if exists public.cancel_stale_unpaid_invite_orders();
drop table if exists public.invite_cleanup_log;
