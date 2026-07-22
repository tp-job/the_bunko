---
name: requirement-gathering
description: Turning a vague request into buildable, testable requirements — stakeholder questions, scope boundaries, acceptance criteria, and edge cases. Use at the start of a feature, when a ticket says "make it better", or when a build is halfway done and the goal keeps moving.
---

# Requirement Gathering

## Get to the actual problem

The first request is a proposed solution, not a problem. Work backwards:

- "What are you doing today without this?"
- "What goes wrong because it's missing?"
- "Who is affected, and how often?"
- "How would you know, in a month, that this worked?"

That last question is the one that matters most. If nobody can name a way to tell
whether it worked, the requirement isn't ready to build.

## Questions that surface hidden scope

Ask these before estimating anything:

**Users and permissions** — Who can do this? Who can see the result? What does an
admin see that a normal user doesn't?

**Data** — Where does it come from? Who owns it? What happens to existing records
when this ships? Is any of it personal or regulated?

**Scale** — How many, on day one and in a year? What's the largest realistic case?

**Time** — Does this need to be real-time? What's an acceptable delay? Time zones?

**Failure** — What should happen when it fails halfway? Is the operation
reversible? Who gets notified?

**Integration** — What else reads or writes this? What breaks if the shape changes?

Half of all schedule overruns come from one of these being asked after the build
started.

## Write the boundary down

Scope is defined by what's excluded. An explicit non-goals list prevents most
scope disputes:

```markdown
## In scope
- Export the current filtered view to CSV, up to 10,000 rows

## Not in scope (this release)
- Scheduled or recurring exports
- Formats other than CSV
- Exports above 10,000 rows — these show a message directing to the API
```

The excluded items are as valuable as the included ones, and they should be
agreed by the person who asked, not decided quietly.

## Acceptance criteria

Written before implementation, in the language of observable behaviour:

```gherkin
Given a user with a filtered result set of 250 rows
When they select "Export CSV"
Then a file downloads containing 250 rows plus a header
And the columns match the visible table columns, in the same order
And the filename contains the export date
```

Good criteria are testable by someone who didn't build the feature. "Should be
fast" is not a criterion; "responds within 2 seconds at p95 for 10,000 rows" is.

## Always ask about these edge cases

They're missed by default in nearly every spec:

- Empty state — zero results, first-time user
- One item, and the maximum number of items
- Very long text, non-Latin characters, emoji
- Concurrent edits by two users
- Partial failure mid-operation
- Permission revoked while the user has the page open
- Slow network and offline

## Definition of ready

A requirement is buildable when:

- [ ] The problem is stated, not just the solution
- [ ] Success is measurable and someone owns the measurement
- [ ] In-scope and out-of-scope are both written down
- [ ] Acceptance criteria exist and are testable
- [ ] Edge cases and failure behaviour are specified
- [ ] Dependencies and affected systems identified
- [ ] One named person can resolve ambiguity during the build

## During the build

Requirements change; that's normal. What isn't normal is changing them silently.
Every change gets written into the same document with a date, so the record of
what was agreed stays accurate — that record is what protects both the builder
and the requester.
