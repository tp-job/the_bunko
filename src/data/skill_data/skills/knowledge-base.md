---
name: knowledge-base
description: Structuring and maintaining a team knowledge base or documentation site. Use when documentation is scattered and stale, when onboarding takes too long, when setting up docs for a new project, or when deciding what belongs in a doc versus in code.
---

# Knowledge Base

## Four kinds of document

Most bad documentation is two kinds mixed into one page. Separate them:

| Type | Answers | Reader state |
| --- | --- | --- |
| **Tutorial** | "Get me started" | New, needs a guided win |
| **How-to** | "How do I do X" | Has a specific task |
| **Reference** | "What are the options" | Needs exact detail |
| **Explanation** | "Why is it like this" | Building a mental model |

A tutorial that stops to explain architecture loses the beginner. A reference
page with narrative buries the parameter someone came for.

## What belongs in the knowledge base

Write down what is **not** derivable from the code:

- Why a decision was made, and what was rejected
- Operational procedures: deploys, incidents, on-call, rollbacks
- Domain vocabulary and business rules
- Environment and access setup
- Constraints imposed from outside — contracts, regulation, legacy integrations

Do not document what the code already states. A page listing every function
signature is stale the day it's written; generate that from source instead.

## Structure

```
docs/
  start-here.md          # what this is, how to run it, who to ask
  guides/                # how-to, one task per page
  reference/             # generated or exhaustive detail
  decisions/             # ADRs, one per decision, never edited after acceptance
  runbooks/              # operational procedures, one per scenario
```

Rules that keep it navigable:

- One topic per page. If a page needs a table of contents with eight entries,
  it's four pages.
- Descriptive titles that match how people search: "Rotate the API signing key",
  not "Key management".
- Link generously between pages; a knowledge base is a graph, not a shelf.
- Flat beats deep. Three levels of nesting is the practical limit.

## Decision records

One file per decision, immutable once accepted:

```markdown
# ADR-014: Use Postgres row-level security for tenant isolation

Status: Accepted — 2026-03-11
Context: Multi-tenant data with a shared schema; application-layer filtering
had already leaked once in staging.
Decision: Enforce isolation with RLS policies keyed on the session tenant id.
Consequences: Every table needs a policy and an index on tenant_id. Migrations
must add policies. Superuser connections bypass RLS, so admin tooling needs care.
Alternatives: Schema-per-tenant (rejected: migration cost at 1000+ tenants).
```

Superseding a decision means writing a new ADR that links back, never editing the
old one. The value is the record of what was true when the choice was made.

## Keeping it alive

Documentation rots silently. Counter it structurally:

- **Ownership.** Every page has a named owner in its frontmatter.
- **Review date.** A page unreviewed for six months is flagged, not trusted.
- **Docs in the same PR as the change.** A separate "update the docs" ticket is
  a ticket that will not be done.
- **Delete aggressively.** A wrong page is worse than a missing one, because
  people believe it.
- **Onboarding as the test.** The next new joiner follows the docs and fixes
  every place they get stuck. That is their first contribution.

## Writing

- Lead with the answer; put context after.
- Imperative for instructions: "Run", not "You should run".
- Show real commands and real output, not placeholders that can't be pasted.
- State prerequisites and expected result at the top of every how-to.
- Short sentences. Cut every "simply", "just", and "obviously" — they only tell
  a stuck reader that they should not be stuck.
