# Metrics framework

*What success means for Touchline, how it's instrumented today, and what it deliberately doesn't measure.* · Owner: product · Updated 27 Oct 2026

> **Status:** instrumentation is live in production. **There is no baseline yet**: no real teams, so every target below is a hypothesis to revise after the pilot.

## North star
**Match plans that reach players, per active team, per month.**
A plan "reaches players" when it's published **and** at least one of these happens: a player opens the link, the captain presents it, or someone exports the PDF.

Why this and not sign-ups or plans created: Touchline's value only exists when a briefing changes what happens on Saturday. A plan nobody sees is effort with no outcome. It's a *proxy*, though: we can count opens, not understanding. That's why the pilot adds a direct check (G6, below).

## Driver tree
```mermaid
flowchart TD
  NSM["North star<br/>plans reaching players / active team / month"]
  NSM --> A["Active teams"]
  NSM --> B["Plans published per active team"]
  NSM --> C["Share of published plans that reach players"]
  A --> A1["Activation<br/>full squad + 1 tactic within 7 days"]
  A --> A2["Week-2 return<br/>second fixture planned"]
  B --> B1["Time to first briefing"]
  B --> B2["Publish rate<br/>fixtures with a published plan"]
  C --> C1["Player open rate<br/>public opens per briefing"]
  C --> C2["Present / PDF rate"]
```

| Metric | Definition | Target (hypothesis) | Goal |
|---|---|---|---|
| Activation | Teams with ≥ *format* active players **and** ≥ 1 saved tactic within 7 days of `team_created` | ≥ 60% | G3 |
| Time to first briefing | Median minutes from `team_created` to the team's first `plan_published` | ≤ 10 min | G2 |
| Publish rate | Fixtures whose plan gets published before kickoff | ≥ 50% | — |
| Reach rate | Published plans with ≥ 1 `presentation_opened` (public or owner) or `pdf_exported` | ≥ 40% | G4 |
| Player opens per briefing | Count of public `presentation_opened` per published plan | ≥ half the squad | — |
| Week-2 return | Teams that publish a second plan within 14 days of the first | ≥ 50% | — |
| Matchday detail adoption *(1.1)* | Share of publishes with `has_formation = 1`; mean `roles_count`, `set_piece_jobs`, `subs_count` | Learn, no target | — |

**Guardrails** (must not get worse while we push the numbers above):
- **Privacy:** zero share tokens in any log (checked during every deploy smoke test); zero cross-team access (pgTAP suite).
- **Trust:** link revocations per published plan (`share_revoked`). A spike suggests a link went somewhere it shouldn't.
- **Quality:** PDF export latency p95 < 10 s (`pdf_exported.latency_ms`); no P0/P1 bugs in the pilot.
- **Captain effort:** time to first briefing must not rise as we add features. That's why 1.1/1.2 features never block publishing.

## Direct check (not an event)
**G6: "What's your job on Saturday?"** In the pilot, ask a few players before kickoff. Success: 8 of 10 answer correctly without opening the link. This is the outcome the north star is a proxy for.

## Event dictionary
Events are written by the database function `track_event()`, which checks the team owner and a **per-event property allowlist**; anything else is rejected. Teams are referenced by a random `analytics_id` that users can't read, so events become unlinkable when a team is deleted (DEC-44).

| Event | Fired when | Properties (allowlisted) | Answers |
|---|---|---|---|
| `team_created` | Server confirms a new team | `format` | Sign-ups, format mix |
| `player_added` | Each player saved (one-by-one or pasted) | — | Squad completion |
| `tactic_saved` | Server accepts a board version | `format`, `object_count` | Activation; board richness |
| `match_plan_created` | A fixture's plan is first stored | `format`, `sections_count` | Planning starts |
| `plan_published` | Snapshot committed (first publish or republish) | `slide_count`, `format`, `has_formation`, `roles_count`, `set_piece_jobs`, `subs_count` | Publish rate; 1.1 adoption |
| `presentation_opened` | Presenter or public link loaded | `viewer_type` (`owner`/`public`), `slide_count` | Reach; player opens |
| `pdf_exported` | PDF delivered | `viewer_type`, `slide_count`, `latency_ms` | Reach; PDF guardrail |
| `share_revoked` | Captain revokes a link | `link_age_days` | Trust guardrail |

**Never collected:** names, notes, instructions, emails, share tokens, IP addresses, board JSON, or anything from *Find me*. Find me runs entirely in the player's browser and records nothing, because the public page has no login and tracking who looked themselves up would be tracking players (DEC-55). The cost of that choice: Find me's use can only be learned by asking.

## Example queries
Run by an operator against `analytics_events` (`event`, `team_ref`, `props`, `created_at`):

```sql
-- Activation (proxy): teams with a tactic saved within 7 days of creation
with created as (
  select team_ref, min(created_at) as at from analytics_events where event = 'team_created' group by team_ref
)
select count(*) filter (where exists (
         select 1 from analytics_events t
         where t.team_ref = c.team_ref and t.event = 'tactic_saved' and t.created_at <= c.at + interval '7 days'
       ))::float / nullif(count(*), 0) as activation_rate
from created c;

-- Time to first briefing, in minutes (median)
select percentile_cont(0.5) within group (order by extract(epoch from (p.first_pub - c.at)) / 60) as median_minutes
from (select team_ref, min(created_at) as at from analytics_events where event = 'team_created' group by team_ref) c
join (select team_ref, min(created_at) as first_pub from analytics_events where event = 'plan_published' group by team_ref) p using (team_ref);
```

The activation query uses "saved a tactic" as a proxy; the full definition also needs squad size, which is read from live tables rather than events.

## Known gaps
- **No baseline.** Nothing here has been measured with real users.
- **Opens ≠ understanding.** Hence the G6 check.
- **Republish counts as a publish.** Distinguishing them needs a property; it's cheap to add if the pilot needs it.
- **No dashboard yet.** Queries are run by hand; a dashboard is worth building only once there's data.
