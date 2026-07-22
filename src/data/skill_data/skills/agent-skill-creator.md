---
name: agent-skill-creator
description: How to author a SKILL.md that an agent reliably discovers and follows. Use when writing a new skill from scratch, when a skill exists but never triggers, or when deciding what belongs in a skill versus in project instructions.
---

# Writing an Agent Skill

## What a skill is

A folder containing `SKILL.md`, loaded on demand when its description matches the
task. It is procedural knowledge — the steps and judgement for a recurring kind
of work — not reference documentation.

```
.claude/skills/
  my-skill/
    SKILL.md          # required
    reference.md      # optional, linked from SKILL.md and read only when needed
    scripts/          # optional helpers
```

## The description is the whole discovery mechanism

Nothing else determines whether the skill loads. Most skills that "don't work"
have a description problem, not a content problem.

A description states **what it does** and **when to use it**, using the words a
user would actually type:

```yaml
# BAD — no trigger conditions, vague scope
description: Helps with database stuff.

# GOOD
description: PostgreSQL query optimization and index design. Use when a query is
  slow, when EXPLAIN shows a sequential scan, when designing indexes for a new
  table, or when reviewing migrations for performance impact.
```

Include the symptoms and the synonyms. Someone will say "the page is slow", not
"I need query optimization" — the description has to cover both.

## Frontmatter

```yaml
---
name: postgres-performance
description: >-
  What it does, and the specific conditions that should trigger it.
---
```

`name` is lowercase, hyphenated, and matches the directory. Keep the frontmatter
minimal and valid — a broken YAML block means the skill silently never loads.

## Writing the body

Write for a capable colleague who has never seen this codebase or convention.

- **Be specific and imperative.** "Run `npm ci`", not "you may want to install
  dependencies".
- **Show, then state.** A BAD/BETTER pair teaches faster than a paragraph.
- **Explain the why for anything counterintuitive**, so the agent can generalise
  to cases you didn't list.
- **Cut everything the model already knows.** A skill that explains what an index
  is wastes the context budget that should hold your specifics.
- **Order by frequency.** Most common case first.
- **End with a checklist** when the skill is a review or a procedure.

Aim for under 500 lines. If it's longer, move detail into a reference file and
link to it — the agent reads it only when needed.

## Skill vs. project instructions

| Put it in | When |
| --- | --- |
| `CLAUDE.md` / `AGENTS.md` | Always relevant to this repo — commands, conventions |
| A skill | Relevant sometimes, to a kind of task, possibly across repos |
| A reference file | Detail needed only after the skill has already triggered |

## Test it

A skill you haven't tested is a guess.

1. Write 5–10 realistic prompts, phrased the way a user would phrase them.
2. Run each in a fresh session and record whether the skill loaded.
3. For the ones that missed, the fix is almost always adding their vocabulary to
   the description.
4. Then check the ones that *shouldn't* trigger it. Over-triggering wastes context
   on every unrelated task and is the more expensive failure.

## Maintain

- Revise when the underlying tool or convention changes; a stale skill is
  confidently wrong.
- Delete skills that stopped earning their place.
- Version anything that encodes a pinned tool version, and say so in the body.
