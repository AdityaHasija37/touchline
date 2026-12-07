# Touchline · Product Requirements Document

| Version | Status | Owner | Last updated | Related |
|---|---|---|---|---|
| **2.1** | Live (release 1.3). Pilot not started | Aditya Hasija, product | 7 Dec 2026 | [PR-FAQ](PRFAQ.md) · [Metrics](METRICS.md) · [Roadmap](ROADMAP.md) · [UX spec](../design/UX-SPEC.md) · [Architecture](../engineering/ARCHITECTURE.md) · [Decisions](../DECISIONS.md) |

> **TL;DR.** Grassroots football captains plan matches across a group chat, a whiteboard photo and their own memory, so players turn up with different versions of the plan. Touchline joins the pieces: a squad you enter once flows into this week's lineup, your tactics are reusable, and the whole plan becomes one frozen briefing that players open on their phones, where **each player can find their own job**. Four releases are live. The problem is still a hypothesis: no interviews or pilot yet. That's the next step, and this document says how we'll know.

---

## 1. Problem

### 1.1 Problem statement
Volunteer captains of recurring amateur teams spend real effort preparing for each match, and much of it is lost. The plan is scattered across messages, photos and memory, last month's good idea is gone, and players read different instructions, or none.

### 1.2 Who we're building for
| Persona | Context | Job to be done | What "good" looks like |
|---|---|---|---|
| **Captain** (primary) | Volunteer, plays too; plans on a laptop or phone the night before; 5–20 minutes to spare | *"Get the team on the same page for Saturday without it becoming a second job."* | A plan out in minutes, reused next week |
| **Volunteer coach** | Youth or small-sided teams; teaches shape and set pieces | *"Explain positions consistently, with a picture."* | Boards they can reuse and players actually look at |
| **Player** (consumer) | Opens a link on a phone, often on the way to the pitch; no account | *"Tell me what I'm doing today."* | Their position, role, set-piece jobs and minutes, in ten seconds |

### 1.3 What we know, believe and don't know
| | Statement | Confidence | How we'd find out |
|---|---|---|---|
| Know | Tactics drawing tools already exist and export well (e.g. TacticalPad) | High | Public product pages |
| Believe | The pain is *continuity*, not drawing: re-entering squads and re-sending plans | Medium-low | 5 discovery interviews ([plan](DISCOVERY-PLAN.md)) |
| Believe | Players read a briefing if it's one link and answers "what's my job?" | Low | Pilot: player open rate; "what's your job?" check |
| Believe | Captains will spend ~10 minutes a week on this | Low | Pilot: time to first briefing; week-2 return |
| Don't know | Whether captains want fairness tooling (minutes) or see it as interference | Unknown | Interviews, then usage of the sub plan |

This PRD is written to make those bets testable, not to claim they're true.

### 1.4 Why this, why now
- Group chats are already where teams coordinate. A single link fits that habit instead of fighting it.
- Football games have taught a generation of players the vocabulary of roles and duties ("inverted winger, attack"). Touchline borrows that language for real teams.
- Hosting is close to free at grassroots scale (Vercel + Supabase free tiers), so the product can be free for teams while we learn.

## 2. Goals and non-goals

| ID | Goal | Measure (see [Metrics](METRICS.md)) | Initial target (hypothesis) |
|---|---|---|---|
| G1 | A new captain completes the core loop unaided | Moderated task success | 3 of 3 pilot captains |
| G2 | Time to first briefing is short | Median minutes, sign-up → first publish | ≤ 10 min |
| G3 | Teams activate | Teams with full squad + 1 tactic within 7 days | ≥ 60% of sign-ups |
| G4 | Briefings reach players | Published plans opened by a player, presented or exported | ≥ 40% |
| G5 | It's reliable | No P0/P1 bugs in pilot; save/reopen success | 99% |
| G6 *(1.1)* | Players know their job | Pilot check: "What's your job on Saturday?" answered correctly | 8 of 10 asked |

**Non-goals.** Live tracking or video; AI tactical advice; real-time co-editing; animated tactics; payments, league admin and availability polls; editing on phones (view-only by design). Each is a real need, and each is a different product or a later bet ([Roadmap](ROADMAP.md)).

## 3. Solution

### 3.1 The core loop
```mermaid
flowchart LR
  S["Squad<br/>enter once or paste"] --> T["Tactics<br/>reusable boards"]
  S --> F["Fixture"]
  F --> L["Lineup on the pitch<br/>roles, set pieces, subs"]
  T --> P["Match plan<br/>ordered sections, private notes"]
  L --> P
  P -->|"publish: frozen snapshot"| B(("Briefing"))
  B --> V["Player link<br/>Find me"]
  B --> X["Presenter"]
  B --> D["PDF"]
```

### 3.2 Product principles
1. **Continuity over drawing.** We win on the joined-up loop, not on having the fanciest board.
2. **What players see can't drift.** Publishing freezes a snapshot; presenter, phone and PDF all render that one snapshot (DEC-38, ADR-03).
3. **Private by default.** Private notes sit beside public ones and can never be published; links are secrets that are revocable and never logged.
4. **Never block the captain.** Only an incomplete lineup or an empty plan blocks publishing. Everything else is a warning (D-08).
5. **The player's view is the point.** A plan that doesn't reach players doesn't count, hence the north star ([Metrics](METRICS.md)).

### 3.3 Key journeys
| | Journey | Steps | Recovery |
|---|---|---|---|
| J01 | First-time captain | Sign up → team → paste squad → first shape | Setup checklist always shows the next step |
| J02 | Prepare a match | Fixture → formation → starters, roles → set pieces, subs → sections | Drafts save continuously; publish is blocked only for real gaps |
| J03 | Share and present | Preview → publish → share to team chat → present or PDF | Revoke or rotate the link at any time |
| J04 | Reuse | Duplicate a tactic → edit → attach to next match | Copies never change originals or past briefings |
| J05 | Player finds their job | Open link → **Find your job** → card → highlight on every slide | Old briefings still open; Find me hidden if unsupported |

## 4. Requirements

Priorities: **P0** must work for the product to be viable · **P1** materially better, never blocking. Status reflects automated tests that were actually run; per-requirement evidence is in the [traceability matrix](../TRACEABILITY.md).

### 4.1 Release 1.0: the MVP loop
| ID | Pri | Requirement | Acceptance (summary) | Status |
|---|---|---|---|---|
| AUTH-01 | P0 | Email accounts | Register with confirmation, sign in/out, reset password; private pages redirect | ✅ |
| TEAM-01 | P0 | Teams | Name 2–60, colour, 5/7/11-a-side; owner-only edit and delete | ✅ |
| TEAM-02 | P0 | Squad | Names, numbers, preferred positions; archive keeps history | ✅ |
| TAC-01 | P0 | Formation presets | A preset per format places exactly *n* players | ✅ |
| TAC-02 | P0 | Canvas | Drag players and ball; arrows, lines, zones, text; keyboard alternatives | ✅ |
| TAC-03 | P0 | Persistence | Save, reopen, duplicate, delete; stale-tab conflicts detected | ✅ |
| TAC-04 | P1 | History | 30-step undo/redo | ✅ |
| MATCH-01 | P0 | Fixtures | Opponent, timezone-aware kickoff, optional venue | ✅ |
| MATCH-02 | P0 | Lineup | Unique starters ≤ format, bench; incomplete is a draft and can't publish | ✅ |
| PLAN-01 | P0 | Match plan | Objective; ordered board/notes/reminder sections; private notes; include/exclude | ✅ |
| PRES-01 | P0 | Presenter | Full-screen slides in stored order; keyboard and swipe; legible at 1280×720 | ✅ |
| PRES-02 | P0 | Publish and share | Frozen snapshot behind an unguessable, revocable link; allowlisted content only | ✅ |
| EXP-01 | P0 | PDF | Same order and diagrams as the presenter; Unicode names | ✅ |
| SEC-01 | P0 | Authorisation | No cross-team reads or writes via URLs or direct requests | ✅ |
| NFR-01 | P0 | Responsive and accessible | Briefing readable at 375 px; WCAG 2.2 AA; non-canvas alternatives | 🟡 automated only; no screen-reader or real-device pass yet |

### 4.2 Release 1.1: every player knows their job
| ID | Pri | Requirement | Acceptance (summary) | Status |
|---|---|---|---|---|
| LINE-01 | P1 | Roles, duties, instruction | 20 FM-style roles filtered to the line; duty allowed by role; ≤ 140-char instruction; starters only | ✅ |
| LINE-02 | P1 | Squad on the pitch | Formation per plan; best-fit slotting; swap/bench from the pitch; fit in colour **and** words | ✅ |
| SETP-01 | P1 | Set pieces | Captain, penalties, free kicks, corners L/R, long throws, ≤ 11 marking jobs; starters only | ✅ |
| SUBS-01 | P1 | Sub plan and fair minutes | Valid-sub rules; invalid subs explained and excluded; under-half-game nudge | ✅ |
| VIEW-01 | P1 | Find me | Personal card + highlight on every slide; client-side; no internal ids published | ✅ |

### 4.3 Release 1.2: from first visit to first briefing
Driven by the [UX audit](../design/UX-AUDIT.md). It changes no data and adds no new feature surface: it only fixes the journey.

| ID | Pri | Requirement | Acceptance (summary) | Status |
|---|---|---|---|---|
| ONB-01 | P1 | Guided setup | Team home shows the next match and a 6-step path to a first briefing, with progress and the next step marked; hides when complete | ✅ |
| ONB-02 | P1 | Paste a squad | One player per line in any order; preview before saving; skipped lines explained; ≤ 40 per paste | ✅ |
| PLAN-02 | P1 | One plan status | *Draft* (with what's missing) / *Ready to publish* / *Briefing live*, identical on dashboard, team home, fixtures and plan | ✅ |
| PLAN-03 | P1 | Publish always in reach | Sticky checklist (desktop) and sticky verdict + button (phone) | ✅ |
| SHARE-01 | P1 | Share to the team chat | Native share sheet where available; ready-to-send message; no third-party URL containing the secret link | ✅ |
| VIEW-02 | P1 | First-open prompt | Title slide offers **Find your job** and a kickoff countdown | ✅ |

## 5. Policies and edge cases
- Publishing needs a complete starting lineup and at least one included section; drafts can be anything.
- A published briefing never changes until the captain republishes; editing a tactic later doesn't touch it.
- Archived players stay in past briefings by name and number.
- Revoking a link makes it indistinguishable from a mistyped one; rotating keeps the briefing and replaces the link.
- Set-piece jobs and subs that stop making sense (benched taker, impossible sub) are left out of the briefing, never shown wrongly.
- Changing formation never drops a player from the lineup.
- Players are referenced in published briefings by per-briefing keys, never database ids.
- Save failures keep local changes and offer retry; success is never shown before the server confirms.

## 6. Success metrics
North star: **match plans that reach players per active team per month** (published *and* opened by a player, presented, or exported). Inputs, guardrails, the event dictionary and the queries are in [METRICS.md](METRICS.md). Targets are hypotheses to revise after a baseline, not promises.

## 7. Release plan and status
```mermaid
timeline
  title Touchline releases
  17 Oct 2026 : Spec pack v0.9
  20 Oct 2026 : 1.0 MVP deployed with demo sandboxes : 1.1 Matchday detail
  27 Oct 2026 : 1.2 First-run journey from the UX audit
  7 Dec 2026 : 1.3 Matchday UI and demo playbook
  Next : Discovery interviews : Pilot with 3 to 5 teams
```
**Launch gate for a real pilot** (unchanged from v0.9): one end-to-end automated path ✅; zero critical security findings 🟡 (self-assessed, no independent review); slide/PDF parity ✅ (order and text automated, visuals by eye); accessibility smoke ✅ (automated); laptop + **real phone** rehearsal 🟡 (phone emulated only); **three pilot captains complete the task unassisted ❌**. Details: [release assessment](../RELEASE-ASSESSMENT.md).

## 8. Risks
| Risk | Likelihood × impact | Mitigation / signal |
|---|---|---|
| The problem isn't painful enough to change habits | Medium × High | Interviews before more building; stop or pivot criteria in the [discovery plan](DISCOVERY-PLAN.md) |
| Players don't open the link | Medium × High | Team-chat message, Find your job prompt; measure player opens per briefing |
| Scope creep into a coaching suite | High × Medium | Non-goals above; every addition gets a change record (CR-01 for 1.1) |
| Privacy failure on public links | Low × High | Snapshot allowlist, hashed tokens in the URL fragment, rate limits, revocation; adversarial tests |
| Free-tier limits (paused DB, email sending) | Medium × Medium | Fine for a demo; custom SMTP and paid tier before a pilot |

## 9. Decisions and open questions
Resolved decisions D-01 to D-08 and DEC-01 to DEC-66 are in the [decision register](../DECISIONS.md). Still open:

| ID | Question | Leaning | Needs |
|---|---|---|---|
| Q-06 | Is availability ("who can play Saturday?") the next bet, or does it belong to existing team apps? | Integrate rather than rebuild | Interview signal |
| Q-07 | One owner per team, or a co-coach role? | Co-coach, read/edit, after pilot | Pilot requests |
| Q-08 | Should fairness extend across a season (minutes over time)? | Promising, high reuse of 1.1 | Do captains use the sub plan at all? |
| Q-09 | How would this sustain itself? | Free for teams; a club tier (many teams, shared library) is a hypothesis | Viability interviews with club organisers |

## Appendix
**Glossary.** *Briefing*: the published, frozen version of a match plan. *Section*: one slide-sized part of a plan (board, notes or reminders). *Role / duty*: what a player does and how far they push (FM convention). *Snapshot key*: a per-briefing pseudonym (`p1`…) used instead of a player id.

**Changelog.** v0.9 (17 Oct) original proposal, now in the [archive](../archive/spec-pack/01_Touchline_PRD.md). v1.1 (20 Oct) added §5.1 matchday detail. **v2.0 (27 Oct)** rewritten as a living PRD: consolidates releases 1.0–1.2, adds confidence levels, goal G6, release 1.2 requirements, the risk table and open questions Q-06 to Q-09. **v2.1 (7 Dec)** release 1.3: app shell, visual system, demo playbook, editor and plan clarity (DEC-67 to DEC-71); no requirement changes.
