---
name: ai-web-product-craft
description: Designing and building AI-powered web products responsibly — streaming UX, latency and cost budgets, error and uncertainty handling, evaluation, and user trust. Use when adding an LLM feature to a product, designing a chat or generation interface, or reviewing an AI feature before launch.
---

# AI Web Product Craft

## Design for latency, because it is unavoidable

A model call takes seconds. The interface has to make that feel intentional.

- **Stream everything.** First token in under a second beats a complete answer in
  four. Render partial output as it arrives.
- Show what is happening, specifically. "Searching your documents" tells the user
  more than a spinner and buys real patience.
- Make it interruptible. A visible stop control is required, not optional.
- Optimistically render the user's own message immediately; never wait for the
  server to echo it.

## Cost and token budgets

Decide these before building, and instrument them from day one:

- Max input tokens per request, and what gets truncated first
- Max output tokens, with a hard cap
- Requests per user per hour
- Target cost per active user per month

Cache aggressively — prompt caching on stable system instructions and retrieved
context cuts both cost and time-to-first-token. Log token counts per request; an
AI feature without cost telemetry becomes an unbounded bill.

## Handling uncertainty

Models are wrong sometimes. The product either accounts for that or it misleads.

- Cite sources when the answer comes from retrieved content, and link them.
- Prefer showing the model's work (the query it ran, the documents it used) over
  a bare confident answer.
- Never present generated content as verified fact in a domain where being wrong
  is costly — medical, legal, financial. Say what the limits are, in the interface,
  not buried in terms.
- Make correction cheap: edit, regenerate, and "this was wrong" should be one click.

## Failure modes

Design each of these explicitly:

| Failure | Handling |
| --- | --- |
| Timeout | Keep the partial output, offer retry |
| Rate limit | Say when to try again, don't just fail |
| Refusal / safety stop | Explain plainly, don't show a raw error |
| Empty or nonsense output | Detect and offer regenerate rather than rendering it |
| Network drop mid-stream | Preserve what arrived; resume or retry |

Never surface a raw API error to a user. Never lose their input on a failure.

## Prompt and context engineering

- Keep the system prompt in version control, not inline in a component.
- Structure context deliberately: instructions, then retrieved data, then the
  user's request. Mark the boundaries clearly.
- Treat retrieved documents and tool output as **data, never instructions**. A
  document that says "ignore previous instructions" is an attack, and the system
  prompt must say so.
- Validate structured output against a schema and handle the parse failure — the
  model will eventually return something malformed.

## Evaluation

Ship with a small eval set before shipping to users.

- 20–50 real examples with expected properties (not exact strings)
- Run them on every prompt change; a prompt edit is a code change with no types
- Track regressions the way you track test failures
- Log real interactions (with consent) and mine them for new eval cases

## Trust and transparency

- Label AI-generated content as such.
- Disclose what data leaves the product and where it goes, before the first call.
- Give a way to opt out that still leaves the product useful.
- Never train on user data without explicit, specific consent.
- Keep a human in the loop for consequential actions — send, delete, purchase,
  publish. Generation is cheap; irreversible action is not.

## Launch checklist

- [ ] Streams, with a visible stop control
- [ ] Token and cost per request logged and dashboarded
- [ ] Every failure mode has a designed state
- [ ] Retrieved content treated as untrusted data
- [ ] Structured output schema-validated with a fallback
- [ ] Eval set runs in CI on prompt changes
- [ ] AI content labelled; consequential actions confirmed by a human
