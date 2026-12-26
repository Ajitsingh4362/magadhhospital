-- WhatsApp service login for Magadh Hospital.
--
-- The service on Render signs in with its own user, so the database shows it
-- Magadh's rows only. It never needs the project's secret key, which would open
-- SRK City Hospital's data too.
--
-- First: Supabase -> Authentication -> Users -> Add user -> Create new user
--   Email: whatsapp@magadhhospital.in, any long password, "Auto Confirm User" on.
-- Then run this whole file in the SQL Editor. Safe to run more than once.

begin;

select add_tenant_member('magadh', 'whatsapp@magadhhospital.in', 'staff');

-- Which logins are a clinic's WhatsApp service (nobody can read or change this list from outside)
create table if not exists whatsapp_service_logins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  tenant_id uuid not null references tenants(id) on delete cascade
);
alter table whatsapp_service_logins enable row level security;
revoke all on whatsapp_service_logins from anon, authenticated;

insert into whatsapp_service_logins (user_id, tenant_id)
select u.id, t.id from auth.users u cross join tenants t
 where lower(u.email) = 'whatsapp@magadhhospital.in' and t.slug = 'magadh'
on conflict (user_id) do update set tenant_id = excluded.tenant_id;

create or replace function whatsapp_service_tenant() returns uuid
language sql stable security definer set search_path = public as $$
  select tenant_id from whatsapp_service_logins where user_id = auth.uid();
$$;
revoke all on function whatsapp_service_tenant() from public, anon;
grant execute on function whatsapp_service_tenant() to authenticated;

-- The WhatsApp tables: this login gets its own clinic's rows. Every other login
-- still sees nothing, and services that use the secret key are not affected.
do $$
declare t text;
begin
  foreach t in array array['whatsapp_auth', 'whatsapp_message_log', 'whatsapp_notification_log', 'festivals', 'monthly_promo'] loop
    execute format('grant select, insert, update, delete on %I to authenticated', t);
    execute format('drop policy if exists whatsapp_service on %I', t);
    execute format('create policy whatsapp_service on %I for all to authenticated '
      'using (tenant_id = (select whatsapp_service_tenant())) with check (tenant_id = (select whatsapp_service_tenant()))', t);
  end loop;
end $$;
grant usage, select on sequence whatsapp_message_log_id_seq, whatsapp_notification_log_id_seq to authenticated;

commit;

select u.email, t.name as hospital from whatsapp_service_logins l
  join auth.users u on u.id = l.user_id join tenants t on t.id = l.tenant_id;
