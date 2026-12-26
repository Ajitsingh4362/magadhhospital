# WhatsApp notifier: Magadh Hospital

Sends the hospital's WhatsApp messages automatically from its own number:
appointment confirmations, prescriptions, bills, welcome messages, the website
booking confirmation, and the scheduled ones (appointment reminder the day
before, follow-up reminder, birthday wish, feedback, 7-day follow-up).

It also sends the "new appointment" notifications to the phones and computers
where an admin turned them on (admin panel -> Alerts, `push.js`). No extra
settings: the signing keys are made on the first start and kept in Supabase.

From 9 PM it sends one "Today" summary (appointments, new patients, received,
due) to the devices of owners and admins who turned it on; staff never get it.

From 2 AM it saves a backup of the hospital's records (`backup.js`) in the
private `patient-documents` storage, folder `<clinic id>/backups/`: the last 30
nights plus the first one of each of the last 12 months. Each one is read back
and checked. Admin panel -> Backup shows the result, makes one now and downloads
them. The backups sit in the same Supabase project as the data and leave out
uploaded files (X-rays, reports), so download one to a computer every month.
To put deleted records back: `scripts/backup/restore-sql.mjs`.

Copied from SRK City Hospital's notifier (`srk-city-Hospital/whatsapp-notifier`).
Differences: it signs in to the database as its own user, which can see
Magadh's rows only (both hospitals share one database), instead of using the
secret key; the clinic id is fixed; the hospital's name and website are defaults.

## Deploy on Render (free)

The tables already exist in the shared Supabase project. The service's login is
set up once with `supabase/magadh-whatsapp-login.sql` (steps at its top).

1. Render -> **New -> Web Service** -> this repo. Root Directory
   `whatsapp-notifier`, Build `npm install`, Start `npm start`, Instance: Free.
2. Environment:

   | Key | Value |
   |---|---|
   | `WHATSAPP_LOGIN_PASSWORD` | password of the Supabase user `whatsapp@magadhhospital.in` |
   | `ADMIN_EMAILS` | admin panel login emails allowed to use WhatsApp, comma separated |
   | `CRON_SECRET` | optional, any long random text, for `supabase/whatsapp_scheduler.sql` |
   | `GOOGLE_REVIEW_LINK` | optional |

3. Admin panel -> **Clinic Settings -> Notifier service URL**: the Render address.
4. Admin panel -> **WhatsApp**: scan the QR from the hospital's phone
   (WhatsApp -> Linked devices -> Link a device).

The session is saved in Supabase, so restarts don't need a new scan.

## Notes

- Free hours on Render are 750 a month per workspace: enough for one service
  running day and night, not for two.
- Run it in **one place only**. Two copies with the same session knock each
  other off WhatsApp.
- Baileys is not WhatsApp's official API. Normal messages to the hospital's own
  patients are fine; bulk sending can get the number banned, so festival and
  promo messages stay off unless `ENABLE_BULK_BROADCASTS=true`.
- Never put the Supabase secret key (`sb_secret_...`) here: it opens SRK City
  Hospital's data too.
