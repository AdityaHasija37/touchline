# Phase 9 evidence: release 1.3, a genuine app

Date: 7 Dec 2026. Environment: local Supabase (Docker), Next 16.3.8 dev and production builds, headless Chromium.

## Why
A cold review of the live product found it still read as a project, not an app:
- The default component-library look, with lots of grey text.
- A large team header and a tab row repeated on every page.
- Icon-only editor tools beside a list of raw coordinates.
- A demo team with a single tactic, so the library looked empty.

## Decisions
DEC-67 (app shell), DEC-68 (visual system), DEC-69 (demo playbook), DEC-70 (editor clarity), DEC-71 (plan step bar, not tabs). Full reasoning is in the [decision register](../DECISIONS.md).

## What was done
1. **App shell:** `components/app/app-shell.tsx` (desktop sidebar and phone tab bar) and `components/app/active-team.tsx` (keeps the right team highlighted on pages without a team in the URL). The team layout no longer renders a header; each page has its own `PageHeader`.
2. **Visual system:** new tokens in `app/globals.css` (chalk background, a deep green sidebar with a lime accent, one card shadow) and Barlow Condensed for titles. Shared classes: `surface`, `label`, `section-title`, `scoreline`.
3. **Screens:**
   - Team home: a matchday card and a lighter tour.
   - Tactics library: type filters, pitch-first cards and the board's note.
   - Editor: labelled tools and shortcuts, a hint for the current tool, a colour-keyed object list, *Exact position* folded away.
   - Match plan: a pinned step bar; the phone action bar now sits above the tab bar.
   - Also restyled: sign-in and register (pitch side panel), publish, and the error and 404 pages.
4. **Demo playbook:** `lib/demo/playbook.ts` defines nine 7v7 boards, built through `applyOp`. Provisioning inserts all nine, newest first, and attaches *Defending corners* to Saturday's plan next to the press. Demo visitors land on the team home.
5. **Landing page:** rebuilt as a product page. New images come from `scripts/capture-ui-v2.mjs`, which also writes the README screenshots (DEC-66).

## Commands run (actual exit status)
| Command | Result |
|---|---|
| `npx tsc --noEmit` / `npx eslint .` | exit 0 / exit 0 |
| `npx vitest run` | exit 0, **134/134** in 16 files (adds `playbook.test`, 10 tests) |
| `npm run build` | exit 0 |
| `npx playwright test` | **54/54** on the final run (see below) |

## Caught by testing
- **First full run, 32/54.** It was served on port 3300 while share links are built for 3000, so the player-link tests could not open their briefings. Re-run on 3000: 47/54.
- **Strict-mode clashes (4 tests).** The sidebar team switcher's accessible name contained the team name, so `link /Sunday Rovers/` matched two links. It's now named *All teams* / *Switch team*. The editor breadcrumb and the sidebar both had a *Tactics* link; that test now targets the sidebar.
- **axe colour contrast.** Text at reduced opacity in the sidebar's *Sign out* button was flagged on every screen. It now uses full-strength text on an explicit sidebar background.
- **Expected copy changes (tests updated):**
  - The demo now opens on the team home.
  - The library card shows the format in its summary line.
  - Settings shows the team name in the header label rather than the title.
  - Coordinate fields need *Exact position* opened first.
- **By eye:**
  - The 3-2-1 board's note sat on top of the keeper; it was moved.
  - Long tactic names were cut off in the editor title; the field now sizes to its text.
  - Zone dots in the object list now use the zone's real colour.

## Before and after
| Screen | Before | After |
|---|---|---|
| Landing | ![](phase-9/before-landing.jpg) | ![](phase-9/after-landing.jpg) |
| Team home | ![](phase-9/before-team-home.jpg) | ![](phase-9/after-team-home.jpg) |
| Tactics library | ![](phase-9/before-tactics.jpg) | ![](phase-9/after-tactics.jpg) |
| Tactics editor | ![](phase-9/before-editor.jpg) | ![](phase-9/after-editor.jpg) |
| Phone, team home | ![](phase-9/before-phone-home.jpg) | ![](phase-9/after-phone-home.jpg) |

## Not changed
- **Player-facing pages:** the public briefing, Find me, presenter and PDF keep their layout. Slide titles pick up the new display face.
- **Database:** no migration. No requirement changed.
