---
name: cs-course-designer
description: Designing computer science curricula, lessons, and technical training — learning objectives, sequencing, exercises, and assessment. Use when building a course or workshop, writing a syllabus, designing programming exercises, or turning expertise into teachable material.
---

# CS Course Design

## Start from what they will be able to do

Write outcomes before content. An outcome is observable and testable:

- Weak: "Understand recursion"
- Strong: "Given a tree structure, write a recursive traversal and state its base
  case and termination argument"

Four to six outcomes per module. Everything in the module either serves an outcome
or gets cut. This single constraint removes most of the material that makes
technical courses bloated.

## Sequence by dependency, not by topic tidiness

Map the prerequisite graph, then order by it. The common failure is teaching a
subject in its logical structure rather than its learnable order — presenting all
of type theory before anyone has written a function they wanted types for.

Two rules that fix most sequencing:

- **Motivate before formalising.** Show the problem the concept solves, let
  learners feel the pain, then name the solution.
- **Concrete before abstract.** Three worked examples, then the general rule.
  Never the reverse.

## Manage cognitive load

Beginners have roughly four working-memory slots. Every unfamiliar thing consumes
one — a new language feature, a new tool, an unfamiliar domain, a new editor.

- Introduce one new thing at a time. A lesson on recursion should not also
  introduce a new IDE.
- Give scaffolding and remove it deliberately: worked example → completion problem
  (fill the gap) → full problem.
- Provide the boilerplate. Time spent fighting a build system teaches nothing
  about the topic.

## Exercises

The exercise is where learning happens; the lecture is setup.

Design each with:

- **A reason to care.** A concrete scenario beats "write a function that…".
- **A single new difficulty.** If a learner fails, it should be unambiguous why.
- **Fast feedback.** Automated tests they can run themselves, with messages that
  explain rather than just fail.
- **A stated definition of done.**

Ladder the difficulty: guided walkthrough, then variation, then a problem that
requires transfer to an unfamiliar context. Transfer is the only real evidence of
learning.

## Common failure modes

| Symptom | Cause |
| --- | --- |
| "It made sense in class, I can't do it alone" | Too much lecture, too little practice |
| Everyone stuck at the same point | A hidden prerequisite you didn't teach |
| Fast learners bored, slow ones lost | No optional depth, no floor exercise |
| Good exercise results, poor exams | Exercises tested recall, not transfer |

## Assessment

- Formative (low stakes, frequent) drives learning. Weekly, auto-graded, retryable.
- Summative measures it. It must test the stated outcomes and nothing else.
- Test the skill, not the memory. Give them the reference documentation — the job
  will.
- Rubrics before grading, shared with learners in advance.

## Delivery

- 50-minute block: 10 min framing, 15 min instruction, 20 min practice, 5 min recap.
- Live code — including the mistakes and the debugging. Watching an expert
  recover from an error teaches more than watching flawless code appear.
- Ask questions that reveal misconceptions ("what will this print, and why"),
  not questions with yes answers.

## Iterate

After each run, record where people got stuck, which exercise took twice as long
as planned, and which question came up repeatedly. That list is the next version's
changelog. A course is a product, and the first release is a draft.
