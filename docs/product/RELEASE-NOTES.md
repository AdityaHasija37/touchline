# Release notes

## 1.2: from first visit to first briefing · 27 Oct 2026
A release about the journey rather than features, driven by a full [UX audit](../design/UX-AUDIT.md) of 38 screens.

**New**
- **Team home.** Opening a team now shows the next match, its plan status, a kickoff countdown and one button to continue. Team details and *Delete team* moved to a new **Settings** tab.
- **Get to your first briefing.** A six-step checklist on the team home, with progress and the next step highlighted. It disappears once you're done.
- **Paste a list.** Add the whole squad in one go from a group chat or spreadsheet: `9 Lee Novak FWD`, `Sam Okafor, 1, goalkeeper`, any order. You see a preview first.
- **Share to the team chat.** After publishing, *Share…* opens your phone's share sheet, and *Copy message for the team chat* gives you a ready-to-send line.
- **Find your job.** Players opening a briefing see a *Find your job →* button and a kickoff countdown on the first slide.

**Improved**
- One plan status everywhere (*Draft* with what's missing, *Ready to publish*, *Briefing live*): on the dashboard, team home, fixtures and the plan itself.
- The publish checklist stays in view on desktop; on phones a sticky bar shows the verdict and the *Preview & publish* button.
- Fresh landing-page visuals of the 1.1 features.

**Quality:** 124 unit tests, 133 database assertions, 54/54 end-to-end tests on a production build. A database test was made independent of other test runs. No database migration in this release.

## 1.1: every player knows their job · 20 Oct 2026
- **Squad on the pitch:** choose a formation; starters land in their best-fit slot; swap from the pitch; fit shown as natural / can cover / out of position.
- **Roles and duties:** 20 Football Manager-style roles, three duties, and a one-line personal instruction per starter.
- **Set pieces:** captain, penalties, free kicks, corners left/right, long throws, and marking jobs.
- **Sub plan and fair minutes:** subs by minute, planned minutes per player, and a warning under half a game.
- **Find me:** players pick their name and see only their part, then highlight themselves on every slide.
- New slides on screen and in the PDF: lineup on a pitch, set pieces, sub plan.

**Quality:** 120 unit, 133 database, 52/52 E2E. Migration `20261021000000_roles_setpieces_subs`. Fixed before release: the draft-vs-published check failed after Postgres reordered JSON keys, and scrolling slides weren't reachable by keyboard.

## 1.0: the MVP · 20 Oct 2026
- Email accounts; teams for 5, 7 and 11-a-side; squad with archiving.
- Tactics editor: formations, drag, arrows, lines, zones, text, 30-step undo, keyboard alternatives.
- Fixtures; lineup and bench; ordered plan sections with private notes.
- Publish a frozen briefing behind a private, revocable link; presenter; phone view; PDF.
- One-click demo sandboxes that delete themselves after 24 hours.

**Quality:** 90 unit, 119 database, 50 E2E; axe WCAG 2.2 AA on 13 screens. Built in seven evidence-gated phases ([evidence](../evidence/)).
