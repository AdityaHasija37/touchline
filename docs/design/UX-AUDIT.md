# UX audit and release 1.2

*A design review of every Touchline screen, what I changed because of it, and what I deliberately left alone.*
Date: 27 Oct 2026 · Scope: 38 screens and states, desktop (1440 px) and phone (390 px) · Status: **8 findings fixed and shipped in 1.2**, 4 deferred

---

## Summary

By release 1.1, every feature had tests behind it, but nobody had looked at the product as one experience. So I reviewed it the way a design lead at a large product company would: every screen, empty and full, on a laptop and on a phone, as a brand-new captain and as a player opening a link.

The verdict: **the features were right, but the journey wasn't.** A new captain landed on a settings form, had to discover the order of work alone, typed players in one at a time, and on a phone found the Publish button about 9,500 px down the plan page. Players opening a link were never told what to do first.

Release 1.2 fixes the journey without adding features. It's about **activation** (getting a new team to a first published briefing) and **time to first plan** (PRD goal G2: under 10 minutes).

| | Finding | Severity | Fix in 1.2 |
|---|---|---|---|
| UX-01 | Team "Overview" was a settings form, with *Delete team* on it | High | A real home: next match, plan status, one clear next step. Settings moved to their own tab |
| UX-02 | No path from an empty team to a first briefing | High | "Get to your first briefing": a 6-step checklist with progress that disappears when you're done |
| UX-03 | Players added one form at a time | High | **Paste a list**: the whole squad from a group chat or spreadsheet, with a preview |
| UX-04 | On the plan page the Publish button scrolls out of reach (≈ 9,500 px down on a phone) | High | Sticky checklist on desktop; sticky "Ready to publish · Preview & publish" bar on phones |
| UX-05 | Plan status was invisible or inconsistent across screens | Medium | One status everywhere: *Draft*, *Ready to publish* or *Briefing live*, always in words |
| UX-06 | Sharing was "copy this URL" | Medium | Phone share sheet plus a ready-to-send team-chat message |
| UX-07 | Players opened the link and weren't told what to do | Medium | **Find your job →** and a kickoff countdown on the first slide |
| UX-08 | Landing-page screenshots were out of date and unreadable | Medium | Three focused, current feature tiles |

## How I reviewed it

- **Coverage:** a scripted pass captured every route in each state: signed out, a brand-new account with empty states, and a full demo team (`scripts/capture-ux-audit.mjs`). Raw captures: [`audit/before/`](audit/before/) and [`audit/after/`](audit/after/).
- **Lenses:** Nielsen's heuristics (visibility of system status; match with the real world; recognition over recall; error prevention), the two personas in the PRD (a volunteer captain with five minutes, and a player on a phone in a car park), and the PRD's own success metrics.
- **Severity:** *High* means it blocks or slows the core loop (squad → plan → briefing) for most new users. *Medium* means it adds friction or confusion, but people get through. *Low* is polish.
- **Constraint:** no new features, and no database changes, so the fixes could ship without a migration.

## Findings

### UX-01 · The team overview was a settings form · High
**Saw:** opening a team showed the name, format and colour fields, a *Delete team* button, and one squad count. The most important thing a captain has, Saturday's match, wasn't on the page at all.
**Why it matters:** the overview is the most-visited page and it answered the least-asked question. A destructive action on the landing page is also an error-prevention risk.
**Changed:** the overview is now the team's home. It leads with a **Next match** card (opponent, kickoff, a live countdown, plan status and one primary button), followed by the setup checklist and three linked counts (squad, tactics, live briefings). Team details and deletion moved to a **Settings** tab.

![UX-01 before and after](audit/compare-ux01-overview.jpg)

### UX-02 · No first-run path · High
**Saw:** each empty state explained only itself. A new captain had to work out for themselves that the order is squad → shape → fixture → lineup → publish.
**Why it matters:** activation (G3) depends on people reaching a published briefing, and nothing pointed there.
**Changed:** "Get to your first briefing" shows six steps with done/next state (`aria-current="step"`), a progress bar, and links straight to where each step happens. It disappears once everything is done. The dashboard's empty state now names the same steps.

### UX-03 · Adding players one at a time · High
**Saw:** a 7-a-side team means 7–12 separate form submissions before any planning starts.
**Why it matters:** this is the biggest fixed cost in "time to first plan" (G2), and captains already have the list: in the group chat, a spreadsheet, the league site.
**Changed:** **Paste a list.** One player per line, in whatever order people write it: `9 Lee Novak FWD`, `Sam Okafor, 1, goalkeeper`, `#4 Jo Lindqvist (CB)`. A live preview shows exactly what will be saved and which lines will be skipped, and why. It uses the same validation as adding one player, up to 40 at a time. Parser: `lib/domain/squad-paste.ts`, with unit tests for any word order, list numbering vs shirt numbers, and non-Latin names.

![UX-03 before and after](audit/compare-ux03-paste.jpg)

### UX-04 · The publish action scrolled out of reach · High
**Saw:** the readiness checklist and *Preview & publish* sat at the top of the right rail on desktop, and scrolled away as soon as you worked on sections. On a phone they came after every section, about 9,500 px down.
**Why it matters:** "am I done?" is the question the whole page exists to answer.
**Changed:** the rail is sticky on desktop. On phones a sticky bar shows the verdict ("Ready to publish", or "2 things to fix before publishing", which links to the list) next to the button.

![UX-04 before and after](audit/compare-ux04-plan-phone.jpg)

### UX-05 · Plan status was invisible or inconsistent · Medium
**Saw:** fixtures said "Lineup complete" (but not whether anything was published), the dashboard said nothing, and the plan page said "Draft · private to you" even when a briefing was live.
**Why it matters:** visibility of system status. A captain should know at a glance whether players have the plan.
**Changed:** a single `planStatus()` model (`lib/domain/plan-status.ts`) and one chip, used on the dashboard, the overview, the fixtures list and the plan header: **Draft** (with what's missing, e.g. "5/7 starters · no sections yet"), **Ready to publish**, or **Briefing live**. The label always carries the meaning; colour is only a backup.

![UX-05 before and after](audit/compare-ux05-matches.jpg)

### UX-06 · Sharing stopped at "copy this URL" · Medium
**Saw:** after publishing, the only action was copying a long link.
**Why it matters:** the briefing only counts if it reaches players (our north-star proxy), and grassroots teams live in group chats.
**Changed:** a **Share…** button opens the phone's share sheet where available, and **Copy message for the team chat** copies a ready-to-send line: *"Here's our briefing for the game vs Riverside Dynamos on Sat, 31 Oct 2026, 14:00 GMT. Open it and tap 'Find me' to see your job: …"*.
**Trade-off I chose:** no "Send on WhatsApp" deep link. A `wa.me/?text=` URL would put the secret link in a third-party URL and in WhatsApp's web logs, which breaks the "tokens never appear in URLs or logs" rule (DEC-38). The share sheet hands the link straight to the app instead.

![UX-06 before and after](audit/compare-ux06-share.jpg)

### UX-07 · Players weren't told what to do first · Medium
**Saw:** the first slide is the match title. *Find me* was a small header button that players had no reason to notice.
**Why it matters:** a player's only question is "what's my job?", and the answer was one hidden tap away.
**Changed:** the title slide now ends with **Find your job →** (it opens Find me) and a kickoff countdown ("Kickoff in 4 days"). The countdown is rendered after the page loads, so server and phone clocks can't disagree.

![UX-07 before and after](audit/compare-ux07-player.jpg)

### UX-08 · The landing page undersold the product · Medium
**Saw:** the screenshots predated 1.1, and one was a whole plan page shrunk to an unreadable thumbnail.
**Changed:** the hero phone now shows the lineup on a pitch with a player highlighted, and three focused tiles cover *Squad on the pitch*, *Find me* and *A fair sub plan*. I also removed an unmeasured claim ("most captains get there in under ten minutes") from the dashboard's empty state, because nobody has measured it yet.

![UX-08 before and after](audit/compare-ux08-landing.jpg)

## Deferred, and why

| | Finding | Severity | Why not now |
|---|---|---|---|
| UX-09 | The header shows a raw email when someone signs up without a name | Low | It already falls back to the display name and truncates. An account menu is worth doing alongside multi-team switching |
| UX-10 | The plan page is long even with the sticky bar | Low | Collapsible panels or in-page tabs need real-use data first: which panels captains actually revisit |
| UX-11 | The editor's "Save" button looks disabled once saved | Low | The "All changes saved" text next to it carries the meaning; restyling touches every editor test |
| UX-12 | Auth pages align the logo differently from app pages | Low | Cosmetic |

## How it's verified
- E2E `tests/e2e/ux.spec.ts`. A new team sees "1 of 6 done" and the right next step. Settings are off the overview. Pasting 7 lines adds 6 players and explains the skipped one. Status goes *Draft → Ready → Live* across screens. The share message is present. On a 390 px phone the publish bar stays in view after scrolling. Players see the countdown and *Find your job* opens Find me.
- Unit `tests/unit/squad-paste.test.ts`.
- The accessibility suite now also audits the Settings page. The full gate (124 unit, 133 database, 54 E2E against a production build) passes; see [release notes](../product/RELEASE-NOTES.md).

## What I'd test with real captains
1. **Time to first briefing with Paste a list:** time sign-up → published briefing, unassisted, with and without the paste flow.
2. **Does "Find your job" change behaviour?** In the pilot, ask players before kickoff what their job is, and compare teams whose captain shared via the team-chat message with those who pasted the bare link.
3. **Checklist completion:** where do new teams stall? The step with the biggest drop-off is the next thing to redesign.
