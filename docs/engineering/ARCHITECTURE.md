# Architecture

*How Touchline is built, and why it's built that way.* · Updated 27 Oct 2026 · Supersedes the [v1.1 technical spec](../archive/spec-pack/03_Touchline_Technical_Spec.md)

## At a glance
- **One Next.js 16 app** (App Router, React 19, TypeScript strict) on **Vercel**; **Supabase** for Postgres and Auth.
- **Security lives in the database:** row-level security on every table, column-level grants, and `SECURITY DEFINER` functions for the few cross-table rules.
- **One slide model, three renderers:** the published snapshot becomes `SlideSpec[]`, which the presenter, the phone view and the PDF all draw. They can't disagree.
- **Public links are secrets, not routes:** the token rides in the URL fragment, travels in a POST body, and is stored only as a SHA-256 hash.

## System context
```mermaid
flowchart LR
  subgraph Browser
    C["Captain<br/>app pages"]
    P["Player<br/>/p, token in fragment"]
  end
  subgraph Vercel["Vercel (Next.js)"]
    RSC["Server components<br/>and server actions"]
    API["/api/briefing<br/>/api/briefing/pdf<br/>/api/plans/:id/pdf"]
    PDF["react-pdf renderer"]
  end
  subgraph Supabase
    AUTH[Auth]
    DB[("Postgres<br/>RLS on every table")]
  end
  C -->|"session cookie"| RSC
  RSC -->|"user-scoped queries"| DB
  RSC --> AUTH
  P -->|"POST token in body"| API
  API -->|"service role, one RPC"| DB
  API --> PDF
```
Only two server-side jobs use the service role: the public briefing lookup and demo-sandbox provisioning (DEC-40, DEC-48). Everything a captain does runs as that user, so the database enforces ownership even if application code has a bug.

## Data model
```mermaid
erDiagram
  profiles ||--o{ teams : owns
  teams ||--o{ players : has
  teams ||--o{ tactics : has
  teams ||--o{ matches : plays
  matches ||--|| match_plans : "has one"
  match_plans ||--o{ lineup_assignments : picks
  players ||--o{ lineup_assignments : "is picked"
  match_plans ||--o{ plan_sections : orders
  tactics |o--o{ plan_sections : "attached to"
  match_plans ||--o{ published_plans : publishes
  teams {
    uuid id
    text name
    int match_format "5, 7 or 11"
    uuid analytics_id "hidden from users"
  }
  lineup_assignments {
    text role "starter or bench"
    int formation_slot
    text player_role "FM-style, 1.1"
    text duty "defend, support or attack"
  }
  match_plans {
    text objective
    text formation_id "1.1"
    jsonb set_pieces "max 4 KB"
    jsonb sub_plan "max 8 KB"
  }
  published_plans {
    text share_token_hash "SHA-256 only"
    jsonb snapshot_json "frozen, allowlisted"
    timestamptz revoked_at
  }
```
Plus `audit_events` (publish/revoke/rotate), `analytics_events` (pseudonymous, allowlisted), `share_lookup_counters` (rate limit), and `demo_accounts` / `demo_rate` (sandboxes). Nine migrations in `supabase/migrations/`.

**Notable rules in the database:** players can't be deleted, only archived (history stays valid). `save_lineup()` replaces a lineup atomically and enforces the starter cap. A trigger stops a section attaching another team's tactic. A partial unique index allows one active publication per plan. JSON columns have size caps.

## Publishing and the player link
```mermaid
sequenceDiagram
  actor Captain
  participant App as Next.js (server action)
  participant DB as Postgres
  actor Player
  participant API as /api/briefing
  Captain->>App: Publish
  App->>DB: re-check readiness (server-side)
  App->>App: build snapshot by allowlist (ids become p1 to p9 keys, no private notes)
  App->>DB: insert published_plans(hash(token), snapshot)
  App-->>Captain: share link, shown once
  Player->>API: POST token in body (the fragment is never sent in a URL)
  API->>DB: get_published_snapshot(token, hashed IP)
  DB-->>API: snapshot, or nothing if revoked/unknown/rate-limited
  API-->>Player: snapshot (Cache-Control: no-store)
  Note over Player: Slides, Find me and highlight<br/>are computed in the browser
```
- **Snapshot v1** is strict and additive: fields added in 1.1 are optional, so every earlier briefing still parses. Players are referenced by per-briefing keys, never ids (DEC-53).
- **Republish** keeps the link; **rotate** replaces it; **revoke** makes it identical to a mistyped one.
- **Rate limit:** 60 lookups per minute per HMAC-hashed client IP, enforced inside the database function.
- **"Unpublished changes"** compares canonical (key-sorted) fingerprints, because `jsonb` reorders keys (DEC-57).

## Rendering
```mermaid
flowchart LR
  S["Snapshot"] --> SS["buildSlides()<br/>SlideSpec list"]
  SS --> V["SlideView<br/>presenter and phone"]
  SS --> R["renderBoard()<br/>shared primitives"]
  R --> SVG["BoardSvg"]
  R --> RP["react-pdf Svg"]
  SS --> PDFDOC["BriefingPdf"]
```
Boards (including the pitch lineup, which is generated as an ordinary board) are drawn from one set of primitives, `lib/domain/board-render.ts`, so screen and PDF shapes match by construction. The PDF embeds Noto Sans so names like *Łukasz Żółć* print correctly.

## Code map
| Path | What's there |
|---|---|
| `app/` | Routes: `(auth)`, `(app)` (captain), `(present)`, `/p` (player), `/api/*`, `/privacy` |
| `components/` | UI by area: `tactics/editor`, `matches`, `publish`, `slides`, `teams`, `app` |
| `lib/domain/` | Pure logic, unit-tested: board ops and history, formations, roles, minutes, lineup slots, plan status, readiness, snapshot, slides, squad paste |
| `lib/db/` | Server-only data access (RLS-scoped) |
| `lib/validation/` | Zod schemas at every boundary |
| `lib/pdf/` | react-pdf document |
| `supabase/` | Migrations and pgTAP tests |
| `tests/` | Vitest unit, Playwright E2E (+ axe) |

## Architecture decisions
The original ADRs still hold: **ADR-01** single Next.js codebase · **ADR-02** board coordinates normalised to 0–100 · **ADR-03** immutable publication snapshots · **ADR-04** owner-only writes in the MVP · **ADR-05** server-side publish and PDF. Every later choice is in the [decision register](../DECISIONS.md) (DEC-01 to DEC-66), each with the reason.

## Non-functional targets
| Dimension | Target | Status |
|---|---|---|
| Security | All cross-tenant tests deny; no service keys client-side | ✅ pgTAP on every table; secrets sweep before each push |
| Privacy | No tokens in URLs or logs | ✅ fragment + POST; checked in the deploy smoke test |
| Export | 95% of ≤ 12-slide PDFs under 10 s | 🟡 not load-tested; `latency_ms` is recorded |
| Editor | No data loss on transient network failure | ✅ serialised saves + retry, E2E-tested |
| Compatibility | Latest Chrome, Firefox, Safari | 🟡 Chromium automated only |
| Accessibility | WCAG 2.2 AA | 🟡 axe automated; no screen-reader pass |

Known open issue: an intermittent PDF text-layer quirk (the page looks right; copy-paste shows "*" for "."), tracked in the [release assessment](../RELEASE-ASSESSMENT.md).
