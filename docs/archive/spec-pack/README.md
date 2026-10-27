# Archive: the original spec pack

These are the five documents I wrote **before any code existed** (17 Oct 2026, v0.9), later amended for release 1.1. The build was checked against them phase by phase, and every deviation is logged in the [decision register](../../DECISIONS.md).

They're kept unchanged here as a record of what was planned, because comparing plan with outcome is part of the story. **The current product docs live in [`docs/`](../../README.md)** and supersede these.

| Document | What it was for | Superseded by |
|---|---|---|
| [01 PRD](01_Touchline_PRD.md) | Problem hypothesis, scope, P0/P1 requirements, launch gate | [PRD v2](../../product/PRD.md) |
| [02 UX blueprint](02_Touchline_UX_Blueprint.md) | Screens, journeys, states, microcopy | [UX spec](../../design/UX-SPEC.md) |
| [03 Technical spec](03_Touchline_Technical_Spec.md) | Architecture, schema, contracts, security | [Architecture](../../engineering/ARCHITECTURE.md) |
| [04 Delivery & QA plan](04_Touchline_Delivery_QA_Plan.md) | Sprints, backlog, QA matrix, analytics, discovery guide | [Quality](../../engineering/QUALITY.md), [Metrics](../../product/METRICS.md), [Discovery plan](../../product/DISCOVERY-PLAN.md) |
| [05 Build brief](05_Touchline_Claude_Code_Brief.md) | How the AI coding agent was asked to work: vertical slices, evidence, no unrun "passes" | Still current as a process record |

The `.docx` files are the originals; the `.md` files are conversions (`scripts/docx-to-md.py`) so they can be read on GitHub.
