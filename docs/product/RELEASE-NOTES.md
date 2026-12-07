# Release notes

## 1.3: a genuine app · 7 Dec 2026
A design release. The features were right, but the product still read like a project: a generic component-library look, a big team header and tab row repeated on every page, unlabelled editor tools and a demo with a single tactic.

**New**
- **Matchday look.** A chalk-white app with pitch-green ink, a condensed display face for titles and scores, and white cards with soft shadows. The landing page, sign-in and every app screen share it.
- **App shell.** A sidebar on laptops (team, Home, Squad, Tactics, Matches, Settings, account) and a bottom tab bar on phones replace the repeated team header and tabs. The editor, match plan and publish pages stay inside the right section.
- **A real demo playbook.** The demo team now has nine boards: a 3-2-1 base shape, the 2-3-1 press, build-up from the keeper, a three-pass counter, a low block when leading, goal kicks, attacking and defending corners, and a kick-off routine. Saturday's plan has two of them attached.
- **Library filters.** Filter tactics by shape, attacking, defending or set piece. Cards show the pitch, the board's note and what's on it.
- **Plan step bar.** Lineup, set pieces, subs and briefing, each with its status, stay pinned above the plan, with a *Publish* shortcut.

**Improved**
- **Tactics editor:** every tool has a label and its shortcut; a hint on the pitch says what the current tool does; the object list shows a colour key instead of raw coordinates, and exact positions sit under *Exact position*.
- **Team home** leads with a matchday card: opponent, kickoff countdown and lineup, briefing and sharing progress.
- **Landing page** rebuilt around the product, with new screenshots of the 1.3 app.
- Demo visitors land on the team home with the tour, not on a list of one team.

**Quality:** 134 unit tests (adds the playbook test: every demo board passes the board schema and links all seven starters), 54/54 end-to-end tests, axe WCAG 2.2 AA checks on 19 screens. No database migration.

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
