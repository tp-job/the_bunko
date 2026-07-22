---
name: skill-creator
description: Build, refine, and evaluate agent skills end to end — interviewing for the knowledge, drafting the file, running evals, and tuning the description for trigger accuracy. Use when creating a skill from scratch, improving one that underperforms, or measuring whether a change made a skill better.
---

# Skill Creator

The authoring loop: interview → draft → evaluate → tune. Skipping the evaluate
step is why most skills stay mediocre.

## 1. Interview for the knowledge

A skill is worth writing when someone knows something a capable generalist
doesn't. Extract it with these questions:

- Walk me through the last time you did this. What did you actually do?
- Where do people new to this get it wrong?
- What would you reject in review, that a competent outsider would write?
- What's the rule you follow that isn't written down anywhere?
- What did you believe when you started that turned out to be wrong?

The answers to the last three are the skill. General best practice is not — the
model already has it, and including it dilutes what's actually yours.

## 2. Draft

```yaml
---
name: kebab-case-name
description: >-
  What it does. Use when <trigger 1>, <trigger 2>, or when <symptom in the
  user's own words>.
---
```

Body structure that works:

1. One line of framing — what this is for
2. The decision or ordering rule (what to do first, and why)
3. The content, most common case first, with BAD/BETTER examples
4. Failure modes table
5. A checklist

Keep it under 500 lines. Push depth into `reference.md` and link it.

## 3. Build an eval set

Ten to twenty cases before tuning anything. Each case is a realistic prompt plus
what a good response must contain:

```yaml
- prompt: "the orders page takes 8 seconds to load"
  should_trigger: true
  must_mention: [EXPLAIN, index, N+1]
  must_not: [rewrite the frontend]

- prompt: "add a dark mode toggle"
  should_trigger: false
```

Include negative cases. A skill that triggers on everything is worse than one
that triggers on nothing — it burns context on every unrelated task.

## 4. Measure

Run each prompt in a **fresh session** — a warm session that already saw the
skill proves nothing. Record two numbers separately:

- **Trigger accuracy** — did it load when it should, and stay out when it shouldn't
- **Response quality** — given that it loaded, did the output improve

These have different fixes. Bad triggering is a description problem. Bad output
is a body problem. Diagnosing one as the other is the most common wasted effort
in skill tuning.

## 5. Compare variants blind

Model output varies run to run. To know whether an edit helped:

- Run each variant 3–5 times per case; a single run is noise.
- Compare A and B without knowing which is which.
- Accept the change only if it wins consistently, not on average by a hair.

If two variants tie, keep the shorter one.

## 6. Tune

| Symptom | Fix |
| --- | --- |
| Never triggers | Description missing the user's vocabulary and symptoms |
| Triggers on unrelated tasks | Description too broad; add scope boundaries |
| Triggers but output unchanged | Body restates what the model knows — cut it, add specifics |
| Output inconsistent between runs | Instructions ambiguous; replace prose with steps or a table |
| Ignores part of the skill | Skill too long; split it or move detail to a reference |

## 7. Maintain

Re-run the eval set whenever the skill, the tooling, or the underlying convention
changes. Record the date and result in the repo — a skill with an unknown last
verification is a skill nobody should trust.
