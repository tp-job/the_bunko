---
name: long-horizon-engineering-workflow
description: Executing multi-day or multi-session engineering work without losing context — planning, checkpointing, state files, and safe incremental delivery. Use when a task is too large for one sitting, when work spans many files, or when picking up something started days ago.
---

# Long-Horizon Engineering Workflow

The failure mode of long tasks is not difficulty — it is lost context. Everything
here exists to make the work resumable by someone (or some session) that has
forgotten the details.

## Plan before touching code

Write the plan to a file in the repo, not in your head:

```markdown
# Plan: migrate sessions from JWT to server-side

## Goal
Sessions stored server-side so logout revokes immediately.

## Done when
- Logout invalidates within one request
- No auth regression in the e2e suite
- Old tokens keep working through the deploy window

## Steps
- [x] 1. Add session table + repository (no behaviour change)
- [x] 2. Write sessions on login, dual-read old and new
- [ ] 3. Switch reads to the session table   ← HERE
- [ ] 4. Remove JWT verification path
- [ ] 5. Drop the dual-write

## Decisions
- Sessions in Postgres, not Redis: revocation audit needed (ADR-021)

## Open questions
- Do mobile clients refresh often enough for step 4's window? — asked @sam 07-19
```

Each step is independently shippable and leaves the system working. If a step
can't be, it's two steps.

## Checkpoint discipline

At every stopping point, before you lose the thread:

1. Commit working code. A broken working tree is the most expensive thing to
   return to.
2. Update the plan file: mark the step, move the `← HERE` marker.
3. Note anything you know that isn't in the code — a surprise you found, a thing
   you tried that didn't work, the command you were about to run.

The three minutes spent here save the thirty minutes of re-reading code to
reconstruct what you were doing.

## Resuming

Do not start by reading code. In order:

1. Read the plan file.
2. `git log --oneline -15` and `git diff` — what actually changed.
3. Run the tests. Know the current state factually before assuming it.
4. Only then open the file you were working in.

## Keeping the blast radius small

- One concern per commit, with a message explaining why.
- Behaviour-preserving refactors go in separate commits from behaviour changes.
  Reviewing a diff that does both is how bugs get approved.
- Put risky changes behind a flag so the deploy and the release are separate events.
- Expand-migrate-contract for anything with a schema: add the new shape, write to
  both, move reads, then remove the old. Never a single cut-over.

## When you get stuck

Set a time limit before starting. When it expires:

- Write down what you expected, what happened, and what you've ruled out.
- Try the smallest reproduction outside the real system.
- If still stuck, revert to the last good commit and take a different approach.
  Sunk cost on an approach is the most expensive thing in a long task.

## Verify honestly

- Run the tests, and read the output rather than the exit code.
- Exercise the change the way a user will, not just the way the unit test does.
- If a step was skipped or a check didn't pass, say so in the plan file. A plan
  with an optimistic checkbox is worse than no plan.

## Finish properly

Before calling it done: remove the flag, delete the dead path, update the docs
touched by the change, and delete the plan file — its content that still matters
belongs in an ADR or the README, and its content that doesn't should not survive.
