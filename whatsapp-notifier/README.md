# WhatsApp notifier: Magadh Hospital

Sends the hospital's WhatsApp messages automatically from its own number:
appointment confirmations, prescriptions, bills, welcome messages, the website
booking confirmation, and the scheduled ones (appointment reminder the day
before, follow-up reminder, birthday wish, feedback, 7-day follow-up).

Copied from SRK City Hospital's notifier (`srk-city-Hospital/whatsapp-notifier`).
Differences: the clinic id is fixed to Magadh in `index.js` (both hospitals share
one database), and the hospital's name and website are the defaults.

## Deploy on Render (free)

The tables already exist in the shared Supabase project. A new project needs
`supabase/migrations/20261218000000_whatsapp_notifier.sql` first.

1. Render -> **New -> Web Service** -> this repo. Root Directory
   `whatsapp-notifier`, Build `npm install`, Start `npm start`, Instance: Free.
2. Environment:

   | Key | Value |
   |---|---|
   | `SUPABASE_SERVICE_ROLE_KEY` | Supabase -> Settings -> API Keys -> a **secret** key (`sb_secret_...`). It opens the data of every hospital in the project, so keep it in Render only. |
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
