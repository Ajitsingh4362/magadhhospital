-- WhatsApp notifier: Supabase as the clock (same as dr-suresh's sql/whatsapp_scheduler.sql)
--
-- Render's free tier sleeps when nobody visits it, and a sleeping service can't
-- send reminders. The database never sleeps: every 10 minutes it pings the
-- service (keeps it awake), and every 15 minutes during the day it asks it to
-- send whatever is due. The service never sends anything twice.
--
-- Before running, replace in this file:
--   NOTIFIER_URL_HERE      the Render address, e.g. https://magadh-whatsapp.onrender.com
--   CRON_SECRET_HERE       the same text as CRON_SECRET in Render -> Environment
-- SRK City Hospital's jobs live in the same database under srk-whatsapp-*; this
-- file only touches the magadh-whatsapp-* ones.

create extension if not exists pg_cron;
create extension if not exists pg_net;

select cron.unschedule(jobname) from cron.job
 where jobname in ('magadh-whatsapp-keep-awake', 'magadh-whatsapp-run-due');

-- Every 10 minutes: keep the service awake
select cron.schedule(
  'magadh-whatsapp-keep-awake',
  '*/10 * * * *',
  $$ select net.http_get(url := 'NOTIFIER_URL_HERE/status', timeout_milliseconds := 10000); $$
);

-- Every 15 minutes, 08:30-20:15 India time (03:00-14:59 UTC): send what is due
select cron.schedule(
  'magadh-whatsapp-run-due',
  '*/15 3-14 * * *',
  $$ select net.http_post(
       url := 'NOTIFIER_URL_HERE/run-due',
       headers := jsonb_build_object('Content-Type', 'application/json', 'X-Cron-Secret', 'CRON_SECRET_HERE'),
       body := '{}'::jsonb,
       timeout_milliseconds := 10000
     ); $$
);

-- Check:  select jobname, schedule, active from cron.job;
-- Runs:   select * from cron.job_run_details order by start_time desc limit 20;
