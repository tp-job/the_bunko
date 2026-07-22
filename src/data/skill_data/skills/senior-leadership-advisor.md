---
name: senior-leadership-advisor
description: Advising on engineering leadership decisions — technical strategy, team structure, prioritisation, stakeholder communication, and escalation. Use when preparing a recommendation for leadership, deciding between competing priorities, structuring a team, or writing an update that needs to land with executives.
---

# Senior Leadership Advisor

## Lead with the decision

Executives read the first three lines. Structure every recommendation that way:

```markdown
**Recommendation:** Delay the payments migration to Q4 and ship fraud rules first.
**Why:** Fraud losses are running at £40k/month and the fix is 3 weeks. The
migration saves £8k/month and takes 11 weeks. Order matters more than either.
**Cost of this choice:** Payments migration slips one quarter; the vendor contract
renews at the current rate for three more months (£24k).
**Decision needed by:** 1 August, to hold the Q4 window.
```

Then the detail, for whoever wants it. Never make a reader assemble the
recommendation from evidence you've laid out.

## Frame trade-offs, don't hide them

Every technical choice spends something. Name it in the currency leadership uses:
time, money, risk, and optionality.

- Give two or three real options, with the one you recommend first and marked.
- "Do nothing" is always an option and should be costed, not dismissed.
- State what would change your recommendation. That is what makes it a judgement
  rather than an opinion.

Never present a single option as inevitable. It reads as either naive or as
concealing something, and both cost credibility.

## Prioritisation

When everything is urgent, the useful questions are:

1. What happens if this slips a quarter? (Most things: nothing.)
2. What is irreversible? Do those deliberately; do reversible things fast.
3. What unblocks other people? Multiplier work outranks equivalent solo work.
4. What is compounding? Debt and reliability compound in both directions.

Say no explicitly and give the reason. An unprioritised backlog item that stays
"planned" costs more trust than a clear rejection.

## Technical strategy

- Distinguish the decisions that are hard to reverse (data model, auth,
  multi-tenancy, primary datastore) from the ones that aren't (framework version,
  component library, hosting region). Spend judgement proportionally.
- Buy what isn't your differentiator. Build what is.
- Any strategy that requires a rewrite to start is not a strategy. Find the
  incremental path or find a different destination.
- Write decisions down as ADRs. The reasoning is what the next team needs; the
  outcome they'll read from the code.

## Team structure

- Team boundaries become system boundaries. Draw them where you want the
  interfaces to be.
- Five to eight people. Above that, coordination cost outgrows added capacity.
- Own a service end to end, including its on-call. Split ownership produces
  neglected systems.
- Hiring rarely fixes a delivery problem inside a quarter — new people cost
  capacity before they add it.

## Escalation

Escalate when it's blocked and you've exhausted your authority — not when it's
uncomfortable. Bring: what's blocked, what you've tried, the specific decision or
resource you need, and what happens if it doesn't come. Never escalate a problem
without a proposed answer.

## Communication

- Bad news travels immediately and in person. A slipped date surfaced early is a
  planning input; surfaced late it's a credibility event.
- Match detail to audience: the board wants outcome and risk, a director wants
  trade-offs, a peer wants the mechanism.
- Write the update in the reader's terms. "Reduced p99 latency 40%" is
  engineering; "checkout no longer times out at peak" is the business.
- Own outcomes without qualifiers when they're good, and without excuses when
  they're not.
