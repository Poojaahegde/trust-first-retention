# Trust-First Retention

> A cancellation experience designed to earn the next renewal—not trap the current one.

**Portfolio case study · Consumer growth · Trust & retention**

[Open the decision lab](https://poojaahegde.github.io/trust-first-retention/) · [Read the redacted PRD](docs/PRD_REDACTED.md) · [Inspect the friction map](docs/FRICTION_MAP.md)

![Trust-First Retention preview](assets/preview.svg)

## The product decision

A subscription team sees preventable churn and proposes a conventional save flow: add more steps, hide cancellation behind support, and lead with the biggest discount.

I would not ship that.

This case study reframes the job: **help a customer make a confident exit decision while preserving a credible path back to value**. The proposed experience makes cancellation easy, explains consequences before commitment, and offers one relevant alternative only when it matches the customer's stated reason.

The business does not win when a customer fails to cancel. It wins when the right customer voluntarily stays, support burden falls, and trust survives the moment of exit.

## Start here

| If you have… | Read this | What it demonstrates |
|---|---|---|
| 3 minutes | [Decision lab](https://poojaahegde.github.io/trust-first-retention/) | Working prototype, metric hierarchy, ship/hold logic |
| 7 minutes | [Redacted PRD](docs/PRD_REDACTED.md) | Problem framing, non-goals, requirements, acceptance criteria |
| 5 minutes | [Friction map](docs/FRICTION_MAP.md) | Journey diagnosis, evidence quality, intervention choices |
| 4 minutes | [Experiment plan](docs/EXPERIMENT_PLAN.md) | Hypothesis, unit of randomization, guardrails, stopping rules |
| 3 minutes | [Metrics contract](docs/METRICS_CONTRACT.md) | Event definitions, denominators, decision thresholds |

## What I built

- A responsive cancellation-flow prototype with reason-aware alternatives
- A scenario dashboard that turns metrics into a ship, iterate, or stop decision
- A redacted PRD written to implementation-level clarity
- A friction map separating observed signals from assumptions
- An experiment plan with pre-registered guardrails and failure conditions
- An analytics contract that prevents metric drift after launch

## The hard choices

**Relevance over persuasion.** The flow offers at most one alternative. “Too expensive” may earn a pause or lower plan; “privacy concern” should not trigger a coupon.

**Completion over saves.** Cancellation completion is a guardrail, not a metric to suppress. A retained subscriber only counts after 30 days and a meaningful product action.

**Clarity over false urgency.** No countdowns, preselected offers, guilt copy, or ambiguous buttons.

**One reversible decision.** A customer can return to cancellation without losing progress after viewing an alternative.

## Decision framework

The recommendation is **ship only when all four conditions hold**:

1. Voluntary 30-day retained value improves by at least 3 percentage points.
2. Cancellation completion remains at or above 90%.
3. Cancellation-related support contacts do not increase.
4. Post-flow trust does not decline by more than 0.1 on a five-point scale.

If retention rises while any trust guardrail fails, the test is a loss.

## Repository map

```text
.
├── index.html                 Interactive product + decision lab
├── app.js                     Local interactions and scenario model
├── styles.css                 Responsive, accessible presentation
├── docs/
│   ├── PRD_REDACTED.md        Full product requirements document
│   ├── FRICTION_MAP.md        Journey-level friction diagnosis
│   ├── EXPERIMENT_PLAN.md     Pre-launch experiment design
│   ├── METRICS_CONTRACT.md    Events, formulas, and thresholds
│   └── DECISION_LOG.md        Alternatives and tradeoffs
└── data/sample_funnel.csv     Synthetic scenario inputs
```

## Integrity note

This is a portfolio simulation, not a claim about a real employer or production result. Company identifiers and commercial thresholds are intentionally redacted; all displayed data is synthetic. The artifacts are written at the fidelity I would use with design, engineering, data, legal, and support partners.

## About the builder

Built by [Pooja Hegde](https://github.com/Poojaahegde), an AI product manager and hands-on product builder. I turn ambiguous user problems into testable product decisions, then make the decision easy to inspect.


