# Quality and testing

*What's tested, how, and what isn't yet.* · Updated 7 Dec 2026 · Detailed per-requirement evidence: [traceability matrix](../TRACEABILITY.md)

## The numbers (release 1.3, all run on 7 Dec 2026)
| Layer | Tool | Count | What it proves |
|---|---|---|---|
| Unit | Vitest | **134 tests**, 16 files | Pure rules: board ops and undo, formations, the demo playbook, roles and fit, minutes maths, pitch slotting, snapshot allowlist and keys, slide order, squad-paste parsing, PDF parity and Unicode names |
| Database | pgTAP | **133 assertions**, 9 files | RLS allow/deny for anonymous, owner and other user on every table; constraints; atomic lineup saves; revocation; rate limit; analytics allowlist |
| End to end | Playwright | **54 tests** | Real journeys in a browser, including email confirmation via a local mail catcher, publish → player link → PDF, the demo sandbox, and the 1.2 first-run flow |
| Accessibility | axe-core (in E2E) | 19 screens and states | No serious or critical WCAG 2.2 AA violations |

Every E2E test also fails on any uncaught page error or hydration mismatch, so rendering bugs can't hide behind passing assertions.

## Critical-path test matrix
| ID | Scenario | Expected | Where |
|---|---|---|---|
| QA-01 | Signed-out user opens a private page | Redirect; nothing leaks | `auth.spec` |
| QA-02 | User A opens user B's tactic | 404, no data | `tactics.spec`, `isolation.spec`, pgTAP |
| QA-03 | Move a player, add an arrow, reload | Identical | `tools.spec`, `tactics.spec` |
| QA-04 | Same tactic saved from two stale tabs | Conflict shown, no overwrite | `tactics.spec`, pgTAP |
| QA-05 | 7v7 plan with 6 starters | Publish disabled; draft kept | `matches.spec` |
| QA-06 | Publish, then edit the tactic | Briefing unchanged until republish | `publish.spec` |
| QA-07 | Revoke, then open the link | "Briefing unavailable" | `publish.spec` |
| QA-08 | Export the PDF | Same order and text as slides | `pdf.spec` |
| QA-09 | Briefing on a 375 px phone | No horizontal overflow | `publish.spec`, `demo.spec` |
| QA-10 | Archive a player used historically | Old briefing still renders | `publish.spec` |
| QA-11 to QA-15 | 1.1: fit warnings, benched takers, impossible subs, Find me on a phone, pre-1.1 briefings | See matrix | `plan-extras.spec`, unit |
| UX-01 to UX-07 | 1.2: setup path, paste squad, status everywhere, sticky publish, share message, *Find your job* | See [UX audit](../design/UX-AUDIT.md) | `ux.spec` |

## How to run
```bash
npm run typecheck && npm run lint
npx vitest run
npx supabase test db
npm run build && npm start -- --port 3000 &
npx playwright test
```
Requires Node 22 and Docker for local Supabase ([development guide](../DEVELOPMENT.md)).

## How quality was enforced
- **Evidence or it didn't happen.** Each phase ended with a written record of commands, exit codes, defects and screenshots ([evidence](../evidence/)). "Not run" is written as "not run".
- **Bugs found by tests are written up**, with the fix and a regression test. Examples: a constraint that made team deletion fail, a rate-limit bypass caught in review, letters missing from PDF names, the jsonb key-order bug, and phone slides unreachable by keyboard.
- **Flakiness is reported, not hidden.** On a memory-constrained laptop the dev server times out under parallel E2E; the gate is therefore run against a production build, and both results are recorded.

## Not yet covered
- **CI:** the suites run locally only (next on the [roadmap](../product/ROADMAP.md)).
- **Real devices:** phones are emulated; no iOS Safari or Android pass.
- **Manual accessibility:** no screen-reader walkthrough.
- **Visual regression:** PDF and slide parity is checked for order and text; visuals are reviewed by eye, with no pixel golden files.
- **Independent security review.**
