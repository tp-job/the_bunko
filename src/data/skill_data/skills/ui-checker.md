---
name: ui-checker
description: Systematic UI review pass against a running interface — visual consistency, states, responsiveness, and accessibility. Use before shipping a screen, when reviewing someone else's implementation, or when a page "looks slightly wrong" without an obvious cause.
---

# UI Checker

A repeatable audit. Work top to bottom against the running page, not the code.
Record each finding as: what, where, why it's wrong, smallest fix.

## 1. Consistency sweep

Open the page and look for values that don't belong to the system.

- Spacing off the scale (a 17 px gap among 16s, a 30 among 32s)
- A font size or weight used once
- A border radius that differs from its siblings
- A gray that isn't in the ramp
- Two buttons with the same visual weight competing as primary

These are the findings that make a page feel unfinished without anyone being able
to say why.

## 2. Alignment

- Do edges line up on a common grid? Check left edges of stacked text especially.
- Optical vs mathematical centering — icons inside circular buttons usually need
  a 1 px nudge.
- Consistent gutters at every breakpoint.

## 3. States

For every interactive element, trigger and inspect: default, hover, focus-visible,
active, disabled, loading. Then for every data region: loading, empty, error,
one item, many items, and very long content.

Long content is the reliable bug finder — a 60-character name, a 500-word
description, a number with eight digits. Check that text truncates or wraps
rather than breaking the layout.

## 4. Keyboard

Tab through the entire page without touching the mouse.

- Every interactive element reachable, in visual order
- Focus indicator always visible, never clipped by `overflow: hidden`
- `Escape` closes overlays; focus returns to the trigger
- No keyboard trap
- Skip link to main content

## 5. Responsive

Check 320, 375, 768, 1024, 1440 px, plus 200% zoom at 1280 px.

- No horizontal page scroll at any width
- Touch targets ≥ 44 px on the small sizes
- Tables and code blocks scroll in their own container
- Nothing overlaps or clips

## 6. Color and contrast

- Body text ≥ 4.5:1, large text and UI borders ≥ 3:1
- Both light and dark themes verified, including the manual toggle overriding the
  system preference in both directions
- Disabled states still legible
- No information conveyed by color alone

## 7. Motion

- Transitions 150–250 ms, `transform`/`opacity` only
- Nothing animates on initial page load unless it's intentional
- `prefers-reduced-motion` honoured

## 8. Console and network

Open DevTools. Zero console errors, zero failed requests, no 404 assets, no
layout-shift warnings. A page with console noise has bugs nobody has noticed yet.

## Reporting

Group findings by severity:

- **Blocker** — unusable for some users (keyboard trap, contrast failure, broken
  layout at a common width)
- **Should fix** — visible inconsistency or missing state
- **Polish** — refinement that doesn't block a release

Lead with the blockers and give the exact selector or component for each.
