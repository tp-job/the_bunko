---
name: frontend-design
description: Visual craft for web interfaces — typography, spacing, hierarchy, color, and motion. Use when building a page or component that needs to look finished, when a layout feels off but the cause is unclear, or when translating a design into code.
---

# Frontend Design

## Hierarchy before decoration

Every screen answers three questions in order: what is this, what can I do, what
else exists. If a viewer can't answer the first in two seconds, no amount of
styling fixes it.

Build hierarchy with size, weight, and spacing — in that order. Color is the last
tool, not the first.

## Typography

- Two typefaces maximum: one for headings, one for body. A third is a mistake
  unless it's monospace for code.
- A modular scale, not arbitrary sizes: 12, 14, 16, 20, 24, 32, 48, 64.
- Body text 16 px minimum, line height 1.5–1.6, measure of 60–75 characters.
- Headings tighten as they grow: line height 1.1 at 48 px, negative letter
  spacing on large weights.
- Set `font-variant-numeric: tabular-nums` on anything in a column of numbers.

## Spacing

Use one scale everywhere — 4, 8, 12, 16, 24, 32, 48, 64, 96. No value outside it.

The rule that fixes most amateur layouts: **related things are closer than
unrelated things.** A label sits 4 px from its input and 24 px from the previous
field. When a group feels wrong, the gap inside it is usually too big and the gap
around it too small.

Give layouts more whitespace than feels comfortable, then remove 10%.

## Color

- One accent. It marks the primary action and nothing else — the moment a second
  thing is accent-colored, neither reads as primary.
- Neutrals do the work: a 9-step gray ramp covers backgrounds, borders, and three
  levels of text.
- Semantic colors (success, warning, danger) are reserved for state, never for
  decoration.
- Contrast: 4.5:1 body text, 3:1 large text and interactive borders. Check it,
  don't estimate it.
- Never convey information by color alone.

## Depth

Pick one system and stay in it. Either borders and background steps, or shadows —
mixing both makes surfaces read as noise.

Shadows should look like one light source from above: small blur and low opacity
for resting elements, larger and softer for lifted ones. A crisp dark shadow at
high opacity reads as a mistake.

## Motion

- 150–250 ms for most transitions. Under 100 ms is invisible, over 400 ms is slow.
- Ease-out for things entering, ease-in for things leaving.
- Animate `transform` and `opacity` only.
- Motion should explain a relationship — where a panel came from, what changed.
  Motion for its own sake is a tax on every interaction.
- Honour `prefers-reduced-motion` by cutting duration to zero, not by breaking layout.

## States

A component isn't done until all of these are designed: default, hover, focus
(visible, not removed), active, disabled, loading, empty, and error.

The empty state is the one that gets skipped and the one new users see first.

## Responsive

Design the narrow layout first; it forces prioritization. Breakpoints belong where
the content breaks, not at device widths. Touch targets 44 px minimum.

## Final pass

- [ ] Squint at the screen — the most important element still stands out
- [ ] Every spacing value is on the scale
- [ ] One accent color, used once per view
- [ ] All eight states exist for every interactive element
- [ ] Tab through: focus is always visible and in a sensible order
- [ ] Check at 320 px wide and at 200% browser zoom
