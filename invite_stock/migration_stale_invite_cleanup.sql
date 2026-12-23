-- Stale unpaid invite-order cleanup (Saher order 2026-12-23).
-- Cancels ONLY orders still 'new' (unpaid, no payment evidence) older
-- than 24h that contain a family-invite item, releasing their invite
-- stock reservation (usage is computed from live orders). Paid /
-- confirmed / fulfilled orders are never touched. Every cancellation
-- is logged in public.invite_cleanup_log.
create table if not exists public.invite_cleanup_log (
  id bigint generated always as identity primary key,
  order_id bigint not null,
  order_ref text,
  cancelled_at timestamptz not null default now(),
  reason text not null default 'unpaid_invite_order_older_than_24h'
);
alter table public.invite_cleanup_log enable row level security;

create or replace function public.cancel_stale_unpaid_invite_orders()
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  v_ids bigint[];
  v_refs text[];
begin
  with stale as (
    select o.id, o.order_ref
      from public.orders o
     where o.status = 'new'
       and o.created_at < now() - interval '24 hours'
       and exists (select 1 from jsonb_array_elements(o.items) it
                    where it->>'name' in (
                      'Google Gemini Pro (دعوة عائلة 3 شهور)',
                      'Google Gemini Pro (دعوة عائلة 6 شهور)',
                      'Google Gemini Pro (بلس دعوة عائلة)'))
     for update skip locked
  ), cancelled as (
    update public.orders o
       set status = 'cancelled'
      from stale s
     where o.id = s.id
       and o.status = 'new'
    returning o.id, o.order_ref
  ), logged as (
    insert into public.invite_cleanup_log (order_id, order_ref)
    select id, order_ref from cancelled
    returning order_id, order_ref
  )
  select coalesce(array_agg(order_id), '{}'),
         coalesce(array_agg(order_ref), '{}')
    into v_ids, v_refs
    from logged;
  return jsonb_build_object(
    'cancelled_count', coalesce(array_length(v_ids, 1), 0),
    'cancelled_order_ids', to_jsonb(v_ids),
    'cancelled_order_refs', to_jsonb(v_refs));
end $function$;

revoke all on function public.cancel_stale_unpaid_invite_orders() from public, anon, authenticated;
