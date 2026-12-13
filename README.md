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

- OPD timing: `hospital.hours.opd` in `site.ts`, and the `OPD` line in `src/components/live.tsx` (drives the "OPD open/closed" badge).
- Doctor photos: put the file in `public/images/` and set `photo: "/images/<file>.webp"` on the doctor.
- Hospital photos: add them to `gallery` in `site.ts`; the gallery appears on the Facilities page once it has items.
- Logo: `public/images/logo.svg` (PNG copy `logo.png` for link previews; favicon `src/app/icon.png`).
- Illustrations and photos were generated in Figma ("Magadh Hospital — website images").

## Appointment form
Opens WhatsApp with the details filled in, and posts to `/api/appointment`.
To also receive an email, set in Vercel → Settings → Environment Variables:

| Variable | Example |
|---|---|
| `RESEND_API_KEY` | from resend.com |
| `APPOINTMENT_EMAIL` | hospital inbox |
| `APPOINTMENT_FROM` | `Magadh Hospital <noreply@your-domain>` (verified in Resend) |
| `NEXT_PUBLIC_SITE_URL` | `https://your-domain.in` (for SEO links) |
