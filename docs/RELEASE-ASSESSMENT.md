# Release gap assessment and recommendation

Date: 20 Oct 2026. Scope: the MVP defined in PRD-001 v0.9. Written per the build brief §5: "candid release recommendation".

## Recommendation
**Ready to deploy as a private portfolio demo and invite-only beta. Not ready to claim product validation, and not yet ready for a real pilot with teams' data.**

All 14 P0 requirements and the P1 history requirement are implemented and covered by passing automated tests (14 fully verified, NFR-01 partially). The core loop works end to end without external slide or design software, which is the PRD's own success bar for the MVP. What's missing is mostly evidence about people and real devices, which no amount of local testing can produce, plus a handful of operational prerequisites for hosting other people's data.

## Release 1.2 addendum (27 Oct 2026)
A UX audit of 38 screens found the journey, not the features, was the weak point. Six P1 fixes shipped (ONB-01, ONB-02, PLAN-02, PLAN-03, SHARE-01, VIEW-02; see the [UX audit](design/UX-AUDIT.md)), with no database change. The recommendation is unchanged: ready for a private demo and an invite-only beta, and the next step is people, not code ([discovery plan](product/DISCOVERY-PLAN.md)). Gate run: 124 unit, 133 database, 54/54 E2E on a production build. While running the gate, a database test was found to depend on other test runs, and it now counts only its own data.

## Release 1.1 addendum (20 Oct 2026)
Five P1 additions (LINE-01, LINE-02, SETP-01, SUBS-01, VIEW-01; PRD-001 §5.1) are implemented and covered by passing unit, pgTAP and E2E tests (see `docs/evidence/PHASE-7.md`). They don't change the MVP's publish rules or this recommendation. What they add is a better answer to "what's *my* job on Saturday?", which is the first thing to test with real captains and players. Two defects found while building them were fixed before release: the draft-vs-published comparison broke on Postgres key ordering (DEC-57), and phone slides that scroll weren't keyboard-reachable (found by axe). New caveat: Find me has no analytics by design (DEC-55), so its use can't be measured yet without asking players.

## Launch gate (PRD-001 §9)
| Gate | Status | Notes |
|---|---|---|
| One end-to-end E2E path | ✅ Met | `journey.spec`: register → team → 7 players → tactic → fixture → lineup → publish → present → PDF |
| Zero critical security findings | 🟡 Self-assessed | RLS, grants and token handling are tested (pgTAP, 7 files). One serious issue (rate-limit bypass) was found and fixed in self-review. **No independent security review yet** |
| PDF / slide parity check | 🟡 Mostly met | Shared primitives and SlideSpec; automated order and text parity for 5/7/11; visual review by eye; no pixel golden files |
| Accessibility smoke check | ✅ Met (automated) | axe WCAG 2.2 AA on 13 screens, no serious/critical issues. Manual screen-reader pass not done |
| Manual rehearsal on laptop and phone | 🟡 Partial | Laptop: done through browser automation and screenshots. **Real phone: not done** |
| ≥3 pilot captains complete the task unassisted | ❌ Not done | Needs real captains (PLAN-004 §6) |

## Gaps, by severity
**Blocking a real pilot**
1. **No discovery or pilot evidence.** The 5 interviews (PRD §2.2) and 3–5 pilot captains haven't happened. The value proposition is still a hypothesis, and G1–G4 are unmeasured.
2. **Deployed as a demo, not yet pilot-ready.** Live at touchline-olive-six.vercel.app; a live smoke test passed (demo, publish, phone view, PDF, revoke). Still needed for real users: custom SMTP for confirmation emails, and checking the rate limit behind Vercel's real headers.
3. **Contact and data-request process.** The privacy page and runbook need a real contact address. Account deletion is operator-run SQL, not self-service.

**Should fix soon**
4. No CI: the suites run locally only. Add GitHub Actions for typecheck, lint, unit, pgTAP and E2E.
5. Real-device testing: touch drawing on tablets (desktop-first by design), swipe on phones, Safari and Firefox.
6. Independent security review of RLS, the token flow and the service-role route.
7. Free-tier Supabase has no downloadable backups. Run the restore drill in OPERATIONS.md once.

**Known issue (open)**
- **PDF text layer:** in a long-running server, an exported PDF occasionally *looks* right but its hidden text layer (used for copy-paste, search and screen readers on the PDF) maps one "." to "*". It was seen 3 times in roughly 60 full test runs and never in isolation, and verified by rendering the affected file. It doesn't affect printing or the in-app briefing. Both of react-pdf's font-reset paths are unusable (one nulls data without reloading, the other drops built-in fonts), so renders are serialised and the QA-08 test keeps any odd PDF for diagnosis. Next step: reproduce in a minimal case and report it upstream.

**Known product limitations (accepted for MVP)**
- Plan text fields are last-write-wins (DEC-37). Boards have proper conflict detection.
- A share link is shown once and can only be rotated (DEC-39).
- PDFs cover Latin, Cyrillic and Greek scripts (Noto Sans); CJK, Arabic and Hebrew names would lose glyphs.
- No free zoom or pan in the editor (DEC-29); 9v9 deferred (D-01); no multi-coach roles (D-03).

## What was verified (summary)
See `docs/TRACEABILITY.md` for the per-requirement matrix and `docs/evidence/PHASE-0…6.md` for commands, exit codes, defects found and screenshots. Totals at release check: see PHASE-6 evidence.

## Suggested next steps
1. Owner: run 5 discovery conversations (PLAN-004 §6 guide). This is independent of the code.
2. Deploy to Vercel + Supabase (DEPLOY.md) and record the smoke-test results.
3. Add CI.
4. Pilot with 3–5 captains, measure G1–G5 from `analytics_events`, and write up the case study with hypotheses, decisions, feedback and outcomes kept separate.
