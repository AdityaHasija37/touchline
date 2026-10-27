# Discovery and pilot plan

*How we'll find out whether Touchline solves a real problem, before building much more.* · Owner: product · Status: **planned, not started** · Updated 27 Oct 2026

## Why now
Three releases are live and well tested, and none of it has met a real captain. Every extra feature built before that point raises the cost of being wrong. The next unit of work is learning, not code.

## Riskiest assumptions
Ranked by *how bad it is if we're wrong* × *how little we know*. The top rows are tested first.

| # | Assumption | Type | Confidence | Test | Pass signal |
|---|---|---|---|---|---|
| A1 | Captains feel scattered planning as a real, recurring pain | Desirability | Low | Interviews (Q1–Q3) | 3 of 5 describe re-work or confusion unprompted, in the last month |
| A2 | Players will open a briefing link and use it | Desirability | Low | Pilot | Median ≥ half the squad opens each briefing |
| A3 | Captains will spend ~10 minutes a week on it, and come back in week 2 | Viability | Low | Pilot | 2 of 3 pilot teams publish a second plan unprompted |
| A4 | A new captain can get to a first briefing unaided | Usability | Medium | Moderated first-run | 3 of 3 publish unaided; median ≤ 10 min |
| A5 | Roles, set pieces and minutes help rather than overwhelm | Usability | Unknown | Pilot usage (`plan_published` props) + debrief | Used by ≥ 1 of 3 teams and not described as "too much" |
| A6 | Fair minutes is wanted, not seen as interference | Desirability | Unknown | Interviews (Q6) | Mixed is fine; it decides whether this is a feature or a setting |
| A7 | Free-tier hosting holds at pilot scale | Feasibility | High | Already running | No pauses or quota errors during the pilot |

## Part 1: five discovery interviews (week 1)
**Who:** captains or volunteer coaches of a recurring amateur team (5, 7 or 11-a-side), mixed digital confidence, at least two who don't use any team app. **Not:** friends who'll be polite about the product.

**Guide (30 minutes, about their last match, not about Touchline):**
1. Walk me through how you got ready for your last game. When did you start? (*listen for: where things live*)
2. What did you tell the team, and how? What did you have to say twice?
3. Show me how you explained the shape or positions. What did players actually look at?
4. What changed on the day? What went wrong that a plan could have helped with?
5. Which message or picture did players actually go back to?
6. How do you decide who plays and for how long? Has that ever caused friction?
7. If this all took you no time at all, what would you do with the time? (*value*)

Then, and only then, a 5-minute look at the demo: *"What would you do first? What would you ignore?"*

**Rules:** don't pitch; ask about the past, not hypotheticals; note exact words; one note-taker; get permission before quoting anyone in a portfolio.

**Synthesis:** an affinity map of pains, current workarounds and moments of truth. Then update the [PRD](PRD.md) §1.3 confidence table and the [roadmap](ROADMAP.md).

## Part 2: pilot (weeks 2–4)
- **Teams:** 3–5 real teams, each preparing at least two real fixtures.
- **Setup:** a production account per captain (needs custom SMTP first), a 15-minute kickoff call, then no help unless asked. Every assist is logged as an "assistance event".
- **Measure:** the [metrics](METRICS.md) north star and inputs from events; plus G6. Before one match per team, ask three players, *"What's your job on Saturday?"*
- **Debrief:** a 20-minute call per captain after the second fixture.

## Decision criteria (set in advance)
| Outcome | Signal | What we do |
|---|---|---|
| **Persevere** | A1 and A2 pass; A3 passes for at least 2 teams | Fix the top drop-off step, then widen the pilot |
| **Pivot the wedge** | A1 passes but A2 fails (captains care, players don't open) | Make the output live *inside* the group chat (image or summary card) instead of a link |
| **Pivot the user** | A1 fails for captains but coaches of youth teams light up | Re-scope for youth coaches (parents as the audience) |
| **Stop** | A1 fails across the board | Write up what we learned; stop building |

## Ethics and privacy
Interviewees and pilot teams are told how data is handled ([privacy page](https://touchline-olive-six.vercel.app/privacy)). No recordings without consent. Team material only appears in the portfolio with permission, and anonymised.
