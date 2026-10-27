# Touchline docs

Everything behind the product: why it exists, what it does, how it's built, and how I know it works. It's written to be read by product people first.

## Pick a reading path
| You have | Read | You'll come away with |
|---|---|---|
| **5 minutes** | [Case study, short version](product/CASE-STUDY.md) → [PR-FAQ](product/PRFAQ.md) | The bet, the three releases, and the hard questions |
| **20 minutes** | + [PRD](product/PRD.md) → [Metrics](product/METRICS.md) → [UX audit](design/UX-AUDIT.md) | How I scope, measure and critique my own product |
| **An hour** | + [Discovery plan](product/DISCOVERY-PLAN.md) → [Decisions, top ten](DECISIONS.md) → [Architecture](engineering/ARCHITECTURE.md) | The trade-offs, the kill criteria, and the system behind it |
| **Skeptical** | [Release assessment](RELEASE-ASSESSMENT.md) → [Traceability](TRACEABILITY.md) → [Evidence](evidence/) | What's verified, what isn't, and the raw test runs |

## Product
| Doc | What it is | Status |
|---|---|---|
| [PR-FAQ](product/PRFAQ.md) | A working-backwards announcement and the hard questions (hypothetical, clearly labelled) | Current |
| [PRD v2.0](product/PRD.md) | Problem and confidence levels, goals, principles, every requirement by release, risks, open questions | Living |
| [Metrics](product/METRICS.md) | North star, driver tree, guardrails, event dictionary, example queries | Live instrumentation, no baseline yet |
| [Discovery plan](product/DISCOVERY-PLAN.md) | Riskiest assumptions, interview guide, pilot design, persevere/pivot/stop criteria | Planned |
| [Competitive landscape](product/COMPETITIVE-LANDSCAPE.md) | Alternatives (starting with the group chat), positioning, where we win and don't | Hypothesis |
| [Roadmap](product/ROADMAP.md) | Now / next / later, each bet gated on a signal, and the not-doing list | Current |
| [Release notes](product/RELEASE-NOTES.md) | What shipped in 1.0, 1.1 and 1.2 | Current |
| [Case study](product/CASE-STUDY.md) | The story: scoping, decisions, iterations, what's unproven | Current |

## Design
| Doc | What it is |
|---|---|
| [UX spec](design/UX-SPEC.md) | Principles, information architecture, every screen and its states, patterns, content style, accessibility |
| [UX audit](design/UX-AUDIT.md) | A design review of 38 screens with before/after images, and what shipped in 1.2 |

## Engineering
| Doc | What it is |
|---|---|
| [Architecture](engineering/ARCHITECTURE.md) | System context, data model, publish flow, rendering pipeline (with diagrams) |
| [Quality](engineering/QUALITY.md) | Test layers and counts, the critical-path matrix, what isn't covered yet |
| [Decision register](DECISIONS.md) | Nearly 70 decisions, each with its reason; the top ten at the start |
| [Traceability](TRACEABILITY.md) | Every requirement → code → the tests that prove it |
| [Release assessment](RELEASE-ASSESSMENT.md) | A candid "is it ready?" against the PRD's own launch gate |
| [Development](DEVELOPMENT.md) · [Deploy](DEPLOY.md) · [Operations](OPERATIONS.md) | Run it, ship it, look after it |
| [Evidence](evidence/) | Per-phase records: commands, exit codes, bugs found, screenshots |

## History
The [original spec pack](archive/spec-pack/), written before any code, is kept unchanged so plan and outcome can be compared.
