# The Oxford Wellness Doctor — website

Vite + React static site with prerendered routes for SEO.

## Environment variables

Copy `.env.example` to `.env` for local development. On Vercel, set variables under
**Project → Settings → Environment Variables** (Production and Preview as needed).
Vite embeds `VITE_*` values at **build** time — change them, then redeploy.

Vite `root` is `client/`, so mode env files live there. Production and Vercel
preview builds use **production** mode and load `client/.env.production`.

| Variable | Required | Purpose |
|---|---|---|
| `PORT` | No | Dev/server port (default 3000) |
| `SENDGRID_API_KEY` | For contact form | SendGrid API key for `POST /api/contact` |
| `SUMUP_API_KEY` | For custom gift vouchers | SumUp API key for `POST /api/sumup-checkout` (server only) |
| `SUMUP_MERCHANT_CODE` | For custom gift vouchers | SumUp merchant code for Hosted Checkout |
| `VITE_GOOGLE_ADS_ID` | No | Google Ads ID, e.g. `AW-XXXXXXX`. If unset, Ads tracking is off. |
| `VITE_GADS_BOOK_LABEL` | No | Conversion label for Cliniko / booking clicks |
| `VITE_GADS_WHATSAPP_LABEL` | No | Conversion label for WhatsApp clicks |
| `VITE_GADS_TEL_LABEL` | No | Conversion label for `tel:` clicks |
| `VITE_GADS_BOOKING_COMPLETED_LABEL` | No | Conversion label when Cliniko posts booking confirmed. Empty = Ads no-op; GA4 still fires. |

### Google Ads defaults

Public Ads IDs are committed in `client/.env.production` so a merge alone enables
tracking on production and Vercel preview builds. Optional `VITE_*` env vars in
Vercel override those defaults without another commit. `.gitignore` ignores
`.env` and `.env*.local` only — `.env.production` is tracked.

### Google Ads + Consent Mode v2

When `VITE_GOOGLE_ADS_ID` is set (from `.env.production` or an env override):

1. `gtag.js` loads site-wide with Consent Mode defaults **denied**.
2. The existing cookie banner Accept / Reject updates consent (`granted` / `denied`) and persists the choice.
3. Conversions fire only after Accept, for Cliniko links (primary), WhatsApp, and phone clicks.
4. When Cliniko posts `cliniko-bookings-page:confirmed`, a booking-completed Ads conversion fires if `VITE_GADS_BOOKING_COMPLETED_LABEL` is set, and a GA4 `booking_completed` event fires after Accept (no patient data).
5. `gclid` / `gbraid` / `wbraid` from the landing URL are stored and, after consent, appended to Cliniko links when missing.

## Scripts

```bash
npm run dev      # local development
npm run build    # production build + prerender
```
