# Magadh Hospital — website

Next.js 16 (App Router) + Tailwind CSS 4, bilingual (Hindi default at `/hi`, English at `/en`). Deploy on Vercel.

## Run locally
```
npm install
npm run dev        # http://localhost:3000
```

## Edit content
All hospital text, departments, doctors, phone numbers and gallery live in `src/content/site.ts`
(interface text in `src/content/ui.ts`). Pages only read from these files.

- OPD timing: `hospital.hours.opd` in `site.ts`.
- Doctor photos: put the file in `public/images/` and set `photo: "/images/<file>.webp"` on the doctor.
- Hospital photos: add them to `gallery` in `site.ts`; the gallery appears on the Facilities page once it has items.
- Logo: `public/images/logo.svg` (PNG copy `logo.png` for link previews; favicon `src/app/icon.png`).
- Illustrations and photos were generated in Figma ("Magadh Hospital — website images").

## Appointment form
Opens WhatsApp with the details filled in, and posts to `/api/appointment`, which saves the
request to the clinic database (Admin -> Appointments).
To also receive an email, set in Vercel → Settings → Environment Variables:

| Variable | Example |
|---|---|
| `RESEND_API_KEY` | from resend.com |
| `APPOINTMENT_EMAIL` | hospital inbox |
| `APPOINTMENT_FROM` | `Magadh Hospital <noreply@your-domain>` (verified in Resend) |
| `NEXT_PUBLIC_SITE_URL` | `https://your-domain.in` (for SEO links) |

## Admin panel (`/admin`) and patient portal (`/patient-login`)
Same as the SRK City Hospital panel, on the same multi-tenant schema: one Supabase project can
serve several clinics, and Row Level Security keeps each clinic's data separate.

- Admin: analytics, calendar, patients (consultations, prescriptions, bills with installments,
  reports, PDFs), old patients, appointments, Rx templates, doctors, testimonials, blog, gallery,
  FAQ, notes, WhatsApp, devices, clinic settings.
- Patient portal: Patient ID (e.g. `MH-P-000001`) + last 4 digits of the mobile number.
- Photos added in Admin -> Gallery show on the website gallery. Doctors, FAQ, testimonials and
  blog posts from the admin are not shown on the website; its text is in `src/content/site.ts`.
- Quick-pick lists (departments, medicines, services) and the PDF text: `src/admin/lib/presets.js`.

### Setup (once)
1. New Supabase project only: run `supabase/migrations/20261217000000_multitenant_core.sql` in the SQL Editor.
2. Authentication -> Users -> Add user: the hospital admin's email + password.
3. Put that email in `supabase/setup-magadh.sql` and run it in the SQL Editor.
4. Vercel -> Settings -> Environment Variables, then redeploy:

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://xxxx.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | publishable / anon key |
| `NEXT_PUBLIC_TENANT_SLUG` | `magadh` |

Without these the website works as before (WhatsApp booking only) and the Patient Login link is hidden.

Automatic WhatsApp messages need SRK's separate `whatsapp-notifier` service, which is not part of this repo.

### Database tests
`supabase/tests/rls_test.sql` checks the isolation between clinics on a throwaway local Postgres
(command at the top of the file).
