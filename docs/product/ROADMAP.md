# Roadmap

*Now, next, later: outcomes first, each with the signal that would move it.* · Updated 27 Oct 2026

The roadmap is deliberately short on features. The biggest unknown is whether the problem is real, so most of **Next** is learning.

## Now: shipped
| Release | Outcome | Highlights |
|---|---|---|
| **1.0** (20 Oct 2026) | The core loop works end to end without other software | Squad, tactics editor, fixtures, lineup, ordered plan with private notes, frozen briefing, presenter, phone link, PDF, demo sandboxes |
| **1.1** (20 Oct 2026) | Every player can find their job | Squad on the pitch with fit, FM-style roles and duties, set pieces, sub plan with fair minutes, Find me |
| **1.2** (27 Oct 2026) | A new captain gets to a first briefing faster | Team home with setup checklist, paste a squad, one plan status, sticky publish, share to team chat, *Find your job* prompt ([UX audit](../design/UX-AUDIT.md)) |
| **1.3** (7 Dec 2026) | It looks and works like a real app | Sidebar and phone tab bar, matchday visual system, nine-board demo playbook, labelled editor tools, plan step bar, new landing page |

## Next: pilot readiness and learning (target: the next 4 weeks)
| Item | Why | Done when |
|---|---|---|
| 5 discovery interviews | Riskiest assumption A1 ([plan](DISCOVERY-PLAN.md)) | Synthesis written; PRD §1.3 updated |
| Custom SMTP for sign-up emails | Real captains can't confirm accounts on Supabase's built-in sender | A non-member receives and confirms |
| CI pipeline | Tests run only locally today | Typecheck, lint, unit, pgTAP and E2E on every push |
| Real-device pass | Only emulated phones so far | iOS Safari + Android Chrome checklist recorded |
| 3–5 team pilot | Goals G1–G6 | Persevere / pivot / stop decision made against the pre-set criteria |

## Later: bets, each gated on a signal
| Bet | Hypothesis | Pull it forward if… |
|---|---|---|
| **Season minutes** | Fairness matters over a season more than one match; 1.1's sub plan makes this cheap | Pilot captains use the sub plan and ask "who's played least?" |
| **Availability** ("who can play Saturday?") | Lineups start from who's available | Interviews show it's the first step of planning. Integrate before building (Q-06) |
| **Co-coach role** | Two people often share the job | Two or more pilot teams ask to share access (Q-07) |
| **Briefing card in the chat** | Some players will never open a link | A2 fails: players don't open links even from the team chat |
| **9v9 format** | Common in youth football | Youth coaches appear in the pilot |
| **Offline / installable** | Pitches have bad signal | Players report the link failing at the ground |

## Not doing
Live tracking or video analysis · AI tactical advice · real-time co-editing · animated tactics · payments or league admin · public team pages · editing on phones. Each is a real need, but each either slows the core loop or belongs to another product. Revisit only with evidence from the pilot.
