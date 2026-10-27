# UX specification

*How Touchline is organised, how it behaves, and how it talks.* · Updated 27 Oct 2026 · Supersedes the [v1.1 UX blueprint](../archive/spec-pack/02_Touchline_UX_Blueprint.md) · Latest review: [UX audit](UX-AUDIT.md)

## Experience principles
1. **Saturday first.** Every screen should help answer "are we ready for the next match?"
2. **Show the next step.** Empty states, the setup checklist and the plan checklist always name one next action.
3. **Status in words.** Draft, ready and live are labelled, not just coloured. Fit is "natural / can cover / out of position", not just a ring.
4. **Never lose work, never block for polish.** Everything autosaves with serialised requests and retry; only real gaps block publishing.
5. **The player's ten seconds.** A player on a phone should find their job faster than they could scroll a group chat.

## Information architecture
```mermaid
flowchart TD
  L["Landing /"] --> D["Demo sandbox"]
  L --> A["Sign up / Sign in"]
  A --> T["Your teams /app/teams"]
  D --> T
  T --> H["Team home<br/>next match + setup checklist"]
  H --- SQ["Squad"]
  H --- TA["Tactics library"]
  H --- MA["Fixtures"]
  H --- SE["Settings"]
  TA --> ED["Tactics editor"]
  MA --> PL["Match plan"]
  PL --> PU["Preview and publish"]
  PU --> PR["Presenter"]
  PU -.->|"share link"| PV["Player briefing /p<br/>Find me"]
```

## Screens
| Screen | Route | Job | Primary action | Key states |
|---|---|---|---|---|
| Landing | `/` | Explain the product in 10 seconds; get to the demo | Try the demo | Demo busy |
| Your teams | `/app/teams` | Pick a team; see if Saturday is ready | Open team / New team | First run (five steps named); demo tour |
| Team home | `/app/teams/:id` | Next match status and the next step | Continue / open the plan | No fixture; setup checklist until complete |
| Squad | `…/squad` | Keep the squad current | Paste a list / Add player | Empty; archived players |
| Tactics library | `…/tactics` | Reusable shapes | New tactic | Empty; duplicate; delete confirmation |
| Tactics editor | `/app/tactics/:id` | Draw a shape | Save | Unsaved; conflict; view-only below 1024 px |
| Fixtures | `…/matches` | Upcoming and past games | Add fixture | Empty; status chip per fixture |
| Settings | `…/settings` | Team details, danger zone | Save changes | Delete requires typing the team name |
| Match plan | `/app/matches/:id/plan` | Lineup, roles, set pieces, subs, sections | Preview & publish (sticky) | Draft / ready / live; blocking vs warning items |
| Preview & publish | `/app/plans/:id/publish` | See exactly what players get; share | Publish / Republish | Not published; live; changed since publish; link shown once |
| Presenter | `/app/plans/:id/present` | Team talk on a screen | Next slide | Draft or published source |
| Player briefing | `/p#token` | Find your job | Find your job → | Unavailable (bad, revoked or old link); rate limited |

## Patterns
- **Autosave.** Edits save on change or blur. Requests are serialised so the last edit wins, and status reads *Saving… / Saved*. A failure keeps local state and shows *Retry*.
- **Plan status chip.** One component, three states: *Draft · what's missing*, *Ready to publish*, *Briefing live*. Used wherever a plan is mentioned.
- **Checklists.** *Blocking* items (red, "Required") stop publishing; *warnings* (amber, "Check") never do.
- **Sticky primary action.** On long pages the main action stays reachable: a rail on desktop, a bottom bar on phones.
- **Destructive actions.** Always a dialog that names what will be lost. Deleting a team requires typing its name.
- **Pitch builder.** Each slot is a button: "LB: Alex Moreno, natural position. Choose player". Picking a player for an occupied slot swaps or benches the occupant, and the list view remains the keyboard-first path.
- **Find me.** A dialog, then a personal card, then *Highlight me*. The highlight ring is yellow with a "Highlighting {name} · Clear" status bar.

## Content style
- **Voice:** plain, friendly, football words. "Starters", "bench", "kickoff", not "participants" or "event".
- **Say what happens next.** "Publish is blocked until all 7 starters are picked" beats "Validation failed".
- **No unmeasured claims** in the product ("most captains…") until there's data.

| Moment | Copy |
|---|---|
| Empty squad | Paste your whole squad from a group chat or spreadsheet, or add players one at a time. |
| Blocked publish | Add all 7 starters before publishing this 7v7 match plan. |
| Out of position | 2 starters are out of position. |
| Broken sub | The player coming off isn't on the pitch at that point. |
| Share | Here's our briefing for the game vs Riverside Dynamos on Sat, 31 Oct… Open it and tap "Find me" to see your job: … |
| Link warning | Anyone with this link can view the published briefing. You can revoke access at any time. |
| Unavailable | This link doesn't work. It may have been replaced or switched off by the team captain. |

## Accessibility and responsive rules
- **Target:** WCAG 2.2 AA, checked automatically on 19 screens and states (axe). Visible focus everywhere; no colour-only meaning; `prefers-reduced-motion` respected.
- **Canvas alternatives:** every board object has a list entry with numeric position fields and arrow-key nudging.
- **Slides** scale with container-query units and reflow to one column on phones; scrollable slides are keyboard-focusable.
- **Breakpoints:** the editor needs ≥ 1024 px (view-only below); everything else works at 375 px with a 16 px gutter and no horizontal scroll.
- **Clocks:** relative times ("Kickoff in 4 days") render after mount, so server and phone never disagree (no hydration mismatch).
