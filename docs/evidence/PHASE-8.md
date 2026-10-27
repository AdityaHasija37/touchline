# Phase 8 evidence: release 1.2, first-run journey (UX audit)

Date: 27 Oct 2026. Environment: local Supabase (Docker), Next 16.3.8 dev and production builds, headless Chromium. Source: [UX audit](../design/UX-AUDIT.md).

## Requirement IDs
ONB-01, ONB-02, PLAN-02, PLAN-03, SHARE-01, VIEW-02 ([PRD v2.0 §4.3](../product/PRD.md)); audit findings UX-01 to UX-08; decisions DEC-59 to DEC-66.

## What was done
1. **Audit:** `scripts/capture-ux-audit.mjs` captured 38 screens and states (signed out; a new account with empty states; a full demo team) at 1440 px and 390 px. They were reviewed against Nielsen's heuristics, the PRD personas and the PRD metrics. Raw captures: `docs/design/audit/before/`.
2. **Build:** team home and Settings tab; setup checklist; paste a squad (parser + action + dialog); `planStatus()` and one status chip; sticky publish rail and phone bar; share sheet and team-chat message; title-slide *Find your job* and kickoff countdown; refreshed landing visuals. No database migration.
3. **After:** the same script was re-run into `docs/design/audit/after/`; side-by-side comparisons are in `docs/design/audit/compare-*.jpg`.
4. **Docs:** product docs rewritten (PRD v2.0, PR-FAQ, metrics, discovery plan, competitive landscape, roadmap, release notes), UX spec, architecture, quality, docs hub and README; original spec pack moved to `docs/archive/spec-pack/`.

## Commands run (actual exit status)
| Command | Result |
|---|---|
| `npm run typecheck` / `npm run lint` | exit 0 / exit 0 |
| `npx vitest run` | exit 0, 124/124 in 15 files (adds `squad-paste.test`) |
| `npx supabase test db` | exit 0, 133 assertions in 9 files, after the fix in defect 3 |
| `npm run build` | exit 0 |
| `npx playwright test` (production build) | **52/54 on the first run** (two tests still expected old copy; see defect 2), then **54/54** |
| `node scripts/check-mermaid.mjs …` | all 8 diagrams in the docs render |

## Defects found and fixed
1. An empty-state line claimed "most captains get there in under ten minutes". That's unmeasured, so it was removed.
2. Two E2E tests asserted the old squad empty-state copy and an ambiguous "No sections yet" text match. Both were updated to the new copy and made exact.
3. **The pgTAP analytics test depended on other test runs.** It counted every event from any team deleted in the last minute, so it failed straight after an E2E run that deleted teams. It's now scoped to its own team.
4. Landing images were cached by filename in Next's image optimiser, so the new phone image didn't show. The files were renamed, and the dev badge was turned off for clean captures (DEC-66).
5. Share-message wording ("Briefing for vs Riverside Dynamos") was rewritten to read naturally.

## Known limitations
- "Ready to publish" on lists is a simplification: it doesn't re-check section-level blockers such as a deleted tactic. The plan checklist and the server still do (DEC-62).
- The share sheet appears only where the browser supports it (most phones, Safari, Chrome on macOS); elsewhere the copy buttons are shown.
- Not tested on a real phone (unchanged).
