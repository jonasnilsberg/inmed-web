# inmed-web

New inmed.no. Astro (SSG + on-demand SSR) + PocketBase + Tailwind v4. Hosted on Dokploy.

## Dev
```sh
pnpm install
pnpm pb      # PocketBase on :8090 (admin: http://localhost:8090/_/)
pnpm dev     # Astro on :4321
```

## Structure
- `src/content/blog/{no,en}/<slug>.mdx` — blog posts. Same filename = translations of each other.
- `src/i18n/` — UI strings + localized route map. Norwegian at `/`, English at `/en`.
- Pages are prerendered by default. Pages with live PocketBase data (prices, booking) use `export const prerender = false`.
- `pocketbase/pb_hooks` — server logic (booking, SMS). `pb_migrations` — schema as code.
- Browser talks to PocketBase via the same-origin proxy `/pb/api/*` (`src/pages/pb/[...path].ts`).

## Booking
Ported 1:1 from the old Django site. Public flow `/bestill-time` (`/en/booking`), staff calendar `/admin`.
- Slots hardcoded 08:30–16 (lunch 12–13; 08:00 removed on old prod), type 1 = 60 min, 2 = 30 min, 3 = block (admin only). Public: Mon–Thu, from tomorrow, max 5 months ahead, not in vacation, max 5 future bookings per phone. Rate limited per IP (migration `1766000100_rate_limits.js`).
- Routes in `pocketbase/pb_hooks/booking.pb.js`, logic in `pb_hooks/lib/booking.js`.
- Staff login: create a record in the `staff` collection in the PocketBase dashboard.
- Booking page notice (e.g. "Kurs uke 42"): `settings` collection in the dashboard.
- Reminder SMS: cron in `pb_hooks/reminders.pb.js`, daily at `REMINDER_HOUR` (default 16, Oslo) for next business day (Fri→Mon); sets `sms_sent_at`. Manual run (superuser): `POST /api/inmed/admin/reminders/run {"force":true}`.
- Retention cleanup: cron in `pb_hooks/cleanup.pb.js`, nightly 03:15 Oslo. Deletes bookings `RETENTION_BOOKING_MONTHS` (12) after appointment date, customers with no booking in `RETENTION_CUSTOMER_MONTHS` (24), vacations 12 months after end. PB logs kept 7 days. Must match `/personvern` (`src/i18n/privacy.ts`). Manual run (superuser): `POST /api/inmed/admin/cleanup/run`.
- Without `GATEWAYAPI_TOKEN`, SMS are only logged (PocketBase dashboard → Logs).
- PocketBase runs with `TZ=Europe/Oslo`; dates/times are stored as local `YYYY-MM-DD` / `HH:MM` text.

## Env
| Var | Service | Notes |
|---|---|---|
| `POCKETBASE_URL` | web | `http://inmed-pocketbase:8090` in compose |
| `GATEWAYAPI_TOKEN` | pocketbase | SMS. Set in Dokploy, never commit |
| `REMINDER_HOUR` | pocketbase | Hour (0–23, Oslo) for reminder SMS. Default 16 |
| `RETENTION_BOOKING_MONTHS` | pocketbase | Delete bookings N months after appointment. Default 12 |
| `RETENTION_CUSTOMER_MONTHS` | pocketbase | Delete customers with no booking in N months. Default 24 |

## Deploy (Dokploy)
Compose app from this repo, `docker-compose.yml`. Domain: `inmed.no` → `web:4321` (HTTPS, Let's Encrypt). Back up the `pb_data` volume.

PocketBase is not public: no domain, not on `dokploy-network`, and the `/pb` proxy blocks the superuser API. Dashboard via SSH tunnel:
```sh
ssh root@<vps> "docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' \$(docker ps -qf name=pocketbase)"
ssh -L 8090:<that-ip>:8090 root@<vps>   # then http://localhost:8090/_/
```
Superuser: `/pb/pocketbase superuser upsert <email> <pw> --dir=/pb/pb_data` in the pocketbase container. Staff users: dashboard → staff → New record; they log in at `/admin`.

VPS runs Docker 29: Dokploy's Traefik must be ≥ v3.6.1, else compose domains 404.
