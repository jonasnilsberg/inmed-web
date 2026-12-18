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

## Env
| Var | Service | Notes |
|---|---|---|
| `POCKETBASE_URL` | web | `http://pocketbase:8090` in compose |
| `GATEWAYAPI_TOKEN` | pocketbase | SMS. Set in Dokploy, never commit |

## Deploy (Dokploy)
Compose app from this repo, `docker-compose.yml`. Domains: `inmed.no` → `web:4321`, `admin.inmed.no` → `pocketbase:8090`. Back up the `pb_data` volume.
