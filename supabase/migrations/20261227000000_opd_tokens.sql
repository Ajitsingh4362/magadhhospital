-- OPD token numbers. Run this whole file once in Supabase -> SQL Editor.
-- Safe to run more than once.
--
-- Only adds one new table and five new functions. No existing table, function
-- or record is changed, so the other hospital in this project is not affected.
-- A login sees its own hospital's tokens only.

begin;

create table if not exists opd_tokens (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references tenants(id) on delete cascade,
  day date not null,
  number int not null check (number > 0),
  name text not null,
  phone text,
  reason text,
  patient_id uuid,
  appointment_id uuid references appointments(id) on delete set null,
  status text not null default 'waiting' check (status in ('waiting', 'now', 'skipped', 'seen', 'cancelled')),
  -- The patient's link (/token/<code>): random, so a number can't be guessed
  code text not null unique default substr(replace(gen_random_uuid()::text, '-', ''), 1, 10),
  called_at timestamptz,
  prev_status text,          -- what it was before it was called, for "Go back"
  prev_called_at timestamptz,
  near_sent_at timestamptz,  -- when the "your number is near" message was due
  created_at timestamptz not null default now(),
  unique (tenant_id, day, number),
  -- Deleting a patient deletes all their data, this too
  foreign key (patient_id, tenant_id) references patients(id, tenant_id) on delete cascade
);
create unique index if not exists opd_tokens_one_now on opd_tokens(tenant_id, day) where status = 'now';
create unique index if not exists opd_tokens_one_per_booking on opd_tokens(appointment_id) where appointment_id is not null;
create index if not exists idx_opd_tokens_patient on opd_tokens(patient_id);

-- Read your own hospital's tokens; every change goes through the functions below
alter table opd_tokens enable row level security;
revoke all on opd_tokens from anon, authenticated;
grant select on opd_tokens to authenticated;
drop policy if exists tenant_read on opd_tokens;
create policy tenant_read on opd_tokens for select to authenticated using (tenant_id = current_tenant_id());

-- Gives the next free number. For a booking: on the booked day (p_today: the
-- patient is here now). Asked again for the same person, the same token comes back.
create or replace function opd_give_token(
  p_name text default null, p_phone text default null, p_reason text default null,
  p_patient_id uuid default null, p_appointment_id uuid default null, p_today boolean default false
) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_tid uuid := current_tenant_id();
  v_today date := (now() at time zone 'Asia/Kolkata')::date;
  v_day date := v_today;
  v_name text := left(trim(coalesce(p_name, '')), 100);
  v_phone text := nullif(right(regexp_replace(coalesce(p_phone, ''), '\D', '', 'g'), 10), '');
  v_reason text := nullif(left(trim(coalesce(p_reason, '')), 200), '');
  v_pid uuid := p_patient_id;
  v_appt appointments%rowtype;
  v_tok opd_tokens%rowtype;
  v_number int;
  v_near timestamptz;
begin
  if v_tid is null then raise exception 'not allowed' using errcode = '42501'; end if;
  -- One at a time per hospital, so two devices can't get the same number
  perform pg_advisory_xact_lock(hashtextextended('opd:' || v_tid, 0));

  if p_appointment_id is not null then
    select * into v_appt from appointments where id = p_appointment_id and tenant_id = v_tid;
    if v_appt.id is null then return jsonb_build_object('ok', false, 'error', 'no_booking'); end if;
    if not coalesce(p_today, false) then v_day := v_appt.preferred_date; end if;
    if v_day is null or v_day < v_today then return jsonb_build_object('ok', false, 'error', 'no_day'); end if;
    v_name := left(v_appt.name, 100);
    v_phone := nullif(right(regexp_replace(coalesce(v_appt.phone, ''), '\D', '', 'g'), 10), '');
    v_reason := coalesce(v_reason, left(v_appt.service, 200));
    v_pid := coalesce(v_appt.patient_id, v_pid);
    select * into v_tok from opd_tokens where appointment_id = p_appointment_id;
    if v_tok.id is not null and v_tok.day = v_day then
      if v_tok.status = 'cancelled' then
        update opd_tokens set status = 'waiting' where id = v_tok.id returning * into v_tok;
      end if;
      return jsonb_build_object('ok', true, 'new', false, 'token', to_jsonb(v_tok));
    end if;
  elsif v_name = '' then
    return jsonb_build_object('ok', false, 'error', 'name');
  end if;
  if v_pid is not null then
    if not exists (select 1 from patients where id = v_pid and tenant_id = v_tid) then
      return jsonb_build_object('ok', false, 'error', 'no_patient');
    end if;
    if p_appointment_id is null then
      select * into v_tok from opd_tokens
       where tenant_id = v_tid and day = v_day and patient_id = v_pid and status in ('waiting', 'now', 'skipped')
       order by number limit 1;
      if v_tok.id is not null then return jsonb_build_object('ok', true, 'new', false, 'token', to_jsonb(v_tok)); end if;
    end if;
  end if;

  select coalesce(max(number), 0) + 1 into v_number from opd_tokens where tenant_id = v_tid and day = v_day;
  -- Next or next but one already: "your number is near" would follow at once
  if v_day = v_today
     and exists (select 1 from opd_tokens where tenant_id = v_tid and day = v_day and called_at is not null)
     and (select count(*) from opd_tokens where tenant_id = v_tid and day = v_day and status = 'waiting') < 2 then
    v_near := now();
  end if;

  if v_tok.id is not null then -- the booking moved to another day
    update opd_tokens set day = v_day, number = v_number, status = 'waiting', name = v_name, phone = v_phone, reason = v_reason,
           patient_id = v_pid, called_at = null, prev_status = null, prev_called_at = null, near_sent_at = v_near
     where id = v_tok.id returning * into v_tok;
  else
    insert into opd_tokens (tenant_id, day, number, name, phone, reason, patient_id, appointment_id, near_sent_at)
    values (v_tid, v_day, v_number, v_name, v_phone, v_reason, v_pid, p_appointment_id, v_near)
    returning * into v_tok;
  end if;
  return jsonb_build_object('ok', true, 'new', true, 'token', to_jsonb(v_tok));
end;
$$;

-- Runs today's line. p_now is the token the screen shows as running: when
-- another device was faster nothing happens ('changed'), so a number is never
-- jumped by two people tapping "Call next" together.
--   next    the running one is done, call the lowest waiting number
--   skip    the running one is not here, call the lowest waiting number
--   call    the running one is done, call p_token
--   back    undo the last call
--   wait    p_token was skipped and is here now: back in the line
--   remove  p_token was given by mistake
-- Returns the patients to tell that their number is near (each one only once).
create or replace function opd_call(p_action text, p_now uuid default null, p_token uuid default null) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_tid uuid := current_tenant_id();
  v_day date := (now() at time zone 'Asia/Kolkata')::date;
  v_now opd_tokens%rowtype;
  v_next uuid;
  v_near jsonb := '[]';
begin
  if v_tid is null then raise exception 'not allowed' using errcode = '42501'; end if;
  perform pg_advisory_xact_lock(hashtextextended('opd:' || v_tid, 0));

  if p_action = 'wait' then
    update opd_tokens set status = 'waiting', called_at = null where id = p_token and tenant_id = v_tid and day = v_day and status = 'skipped';
    return jsonb_build_object('ok', found, 'error', case when not found then 'changed' end, 'near', v_near);
  elsif p_action = 'remove' then
    update opd_tokens set status = 'cancelled' where id = p_token and tenant_id = v_tid and day = v_day and status in ('waiting', 'skipped');
    return jsonb_build_object('ok', found, 'error', case when not found then 'changed' end, 'near', v_near);
  elsif p_action not in ('next', 'skip', 'call', 'back') then
    raise exception 'unknown action';
  end if;

  select * into v_now from opd_tokens where tenant_id = v_tid and day = v_day and status = 'now';
  if v_now.id is distinct from p_now then return jsonb_build_object('ok', false, 'error', 'changed', 'near', v_near); end if;

  if p_action = 'back' then
    select id into v_next from opd_tokens
     where tenant_id = v_tid and day = v_day and status in ('seen', 'skipped') and called_at is not null
     order by called_at desc limit 1;
    if v_next is null and v_now.id is null then return jsonb_build_object('ok', false, 'error', 'changed', 'near', v_near); end if;
    update opd_tokens set status = coalesce(prev_status, 'waiting'), called_at = prev_called_at where id = v_now.id;
    update opd_tokens set status = 'now' where id = v_next;
    return jsonb_build_object('ok', true, 'near', v_near);
  end if;

  if p_action = 'call' then
    select id into v_next from opd_tokens where id = p_token and tenant_id = v_tid and day = v_day and status in ('waiting', 'skipped');
    if v_next is null then return jsonb_build_object('ok', false, 'error', 'changed', 'near', v_near); end if;
  else
    select id into v_next from opd_tokens where tenant_id = v_tid and day = v_day and status = 'waiting' order by number limit 1;
  end if;
  update opd_tokens set status = case when p_action = 'skip' then 'skipped' else 'seen' end where id = v_now.id;
  update opd_tokens set prev_status = status, prev_called_at = called_at, status = 'now', called_at = clock_timestamp() where id = v_next;

  if v_next is not null then
    with near as (
      update opd_tokens set near_sent_at = now()
       where id in (select id from opd_tokens where tenant_id = v_tid and day = v_day and status = 'waiting' order by number limit 2)
         and near_sent_at is null
      returning id, number, name, phone, code
    )
    select coalesce(jsonb_agg(to_jsonb(near) order by number), '[]') into v_near from near;
  end if;
  return jsonb_build_object('ok', true, 'near', v_near, 'number', (select number from opd_tokens where id = v_next));
end;
$$;

-- A booking was cancelled, or is no longer confirmed: its number is not called
create or replace function opd_drop_booking(p_appointment_id uuid) returns void
language sql security definer set search_path = public as $$
  update opd_tokens set status = 'cancelled'
   where appointment_id = p_appointment_id and tenant_id = current_tenant_id() and status in ('waiting', 'skipped');
$$;

-- What a patient sees with their link. Numbers only, nobody's name.
create or replace function opd_token_view(p_code text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
  t opd_tokens%rowtype;
begin
  select * into t from opd_tokens where code = p_code;
  if t.id is null then return jsonb_build_object('ok', false); end if;
  return jsonb_build_object(
    'ok', true, 'number', t.number, 'status', t.status, 'day', t.day,
    'today', (now() at time zone 'Asia/Kolkata')::date,
    'now', (select number from opd_tokens where tenant_id = t.tenant_id and day = t.day and status = 'now'),
    'started', exists (select 1 from opd_tokens where tenant_id = t.tenant_id and day = t.day and called_at is not null),
    'before', (select coalesce(jsonb_agg(number order by number), '[]') from opd_tokens
                where tenant_id = t.tenant_id and day = t.day and status = 'waiting' and number < t.number));
end;
$$;

-- The screen in the waiting hall. Numbers only.
create or replace function opd_board(p_tenant_slug text) returns jsonb
language sql stable security definer set search_path = public as $$
  with d as (
    select o.number, o.status, o.called_at from opd_tokens o join tenants t on t.id = o.tenant_id
     where t.slug = p_tenant_slug and t.active and o.day = (now() at time zone 'Asia/Kolkata')::date
  )
  select jsonb_build_object(
    'now', (select number from d where status = 'now'),
    'called_at', (select called_at from d where status = 'now'),
    'next', (select coalesce(jsonb_agg(number order by number), '[]') from (select number from d where status = 'waiting' order by number limit 3) n),
    'missed', (select coalesce(jsonb_agg(number order by number), '[]') from d where status = 'skipped'));
$$;

revoke all on function opd_give_token(text, text, text, uuid, uuid, boolean) from public, anon;
revoke all on function opd_call(text, uuid, uuid) from public, anon;
revoke all on function opd_drop_booking(uuid) from public, anon;
revoke all on function opd_token_view(text) from public;
revoke all on function opd_board(text) from public;
grant execute on function opd_give_token(text, text, text, uuid, uuid, boolean) to authenticated;
grant execute on function opd_call(text, uuid, uuid) to authenticated;
grant execute on function opd_drop_booking(uuid) to authenticated;
grant execute on function opd_token_view(text) to anon, authenticated;
grant execute on function opd_board(text) to anon, authenticated;

commit;

-- Make the new functions known to the website at once
notify pgrst, 'reload schema';

select 'OPD tokens are ready' as result;
