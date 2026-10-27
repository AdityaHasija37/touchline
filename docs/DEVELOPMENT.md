# Touchline: developer guide

Match preparation for grassroots football captains. Roster → fixture → lineup → tactics boards → a frozen matchday briefing players can open on their phones.

> Status: **release 1.2, deployed** at https://touchline-olive-six.vercel.app. No user research or pilot results exist yet.

## Docs
- [`docs/README.md`](README.md): the documentation hub (product, design, engineering)
- [`engineering/ARCHITECTURE.md`](engineering/ARCHITECTURE.md) and [`engineering/QUALITY.md`](engineering/QUALITY.md): how it's built and tested
- [`DECISIONS.md`](DECISIONS.md): decision register
- [`archive/spec-pack/`](archive/spec-pack/): the original specs (history)

## Prerequisites
Node 22+, Docker Desktop (for local Supabase).

## Setup
```bash
npm install
npx supabase start          # local Postgres + Auth + Mailpit
cp .env.example .env.local  # fill from `npx supabase status`
npm run dev
```

## Environment variables (names only)
`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (server only; used by the public briefing lookup and demo provisioning), `SHARE_RATE_SALT` (server only), `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL` (optional), `DEMO_ENABLED` (optional, default on)

## Commands
| | |
|---|---|
| `npm run check` | typecheck, lint, unit tests, build |
| `npm run test:db` | pgTAP / RLS tests against local Supabase |
| `npm run test:e2e` | Playwright (desktop + 375 px) |
| `npm run db:reset` | re-apply migrations and seed |

## Local demo account
`npm run seed:demo` creates a local-only demo user with three teams, a 7v7 tactic and an upcoming fixture (credentials are in `scripts/seed-demo.mjs`).

## Local resource note
`supabase/config.toml` disables Studio, analytics, realtime, storage and edge functions (Touchline doesn't use them) to keep local dev light. Playwright runs 2 workers against one dev server.
