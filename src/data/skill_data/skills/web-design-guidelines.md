---
name: web-design-guidelines
description: Baseline quality rules for web interfaces covering accessibility, responsiveness, forms, and interaction states. Use when reviewing a page before it ships, auditing an existing site for usability problems, or setting the standard a team builds against.
---

# Web Design Guidelines

A pass/fail baseline. These are not preferences — a screen that misses them is
unfinished.

## Structure

- One `<h1>` per page; heading levels never skip.
- Landmarks used correctly: `<header>`, `<nav>`, `<main>`, `<footer>`. Exactly one
  `<main>`.
- Lists marked up as lists, tables as tables with `<th scope>`.
- `<html lang>` set.

## Interaction

- Anything that navigates is an `<a href>`; anything that acts is a `<button>`.
  A clickable `<div>` is a bug — it is invisible to keyboards and screen readers.
- Focus is always visible. If you remove `outline`, you replace it with something
  at least as clear.
- Tab order follows visual order. No positive `tabindex`.
- Modals trap focus while open, close on `Escape`, and return focus to the trigger.
- Nothing important is hover-only; touch devices have no hover.

## Forms

- Every input has a visible `<label>`. Placeholder text is not a label — it
  disappears exactly when the user needs it.
- Errors appear next to the field, in words, and say how to fix it. Not just red.
- Errors are announced (`aria-live`) and associated with `aria-describedby`.
- Correct `type` and `autocomplete` attributes — this is the difference between a
  30-second and a 3-minute checkout on mobile.
- Validate on blur or submit, never on every keystroke.
- The submit button disables and shows progress during the request, and the form
  is resubmittable if it fails.

## Feedback

Every action gets a response within 100 ms. Every async operation shows loading,
success, and failure. A button that does nothing visible for two seconds will be
clicked three times.

Design the empty state, the error state, and the "one item" state. They are more
common than the populated screenshot in the mockup.

## Responsive

- Works from 320 px to ultrawide, and at 200% browser zoom without horizontal
  scroll.
- Touch targets 44 × 44 px minimum with 8 px between them.
- Wide content (tables, code, diagrams) scrolls inside its own container; the page
  body never scrolls sideways.
- Images have dimensions and `srcset`; mobile never downloads a desktop asset.

## Content

- Front-load the meaningful words. "Save changes", not "Click here to save".
- Link text makes sense out of context — "read the pricing guide", not "click here".
- Sentence case for UI labels; title case only for proper product names.
- Numbers, dates, and currencies formatted for the user's locale.

## Performance as design

Perceived speed is a design property. Reserve space for async content so nothing
jumps. Show skeletons that match the final layout. Load the above-the-fold image
eagerly and everything else lazily.

## Ship checklist

- [ ] Keyboard-only pass completes every primary flow
- [ ] Contrast checked: 4.5:1 text, 3:1 UI
- [ ] Every form field labelled; errors explain the fix
- [ ] Loading, empty, and error states exist
- [ ] 320 px and 200% zoom both usable
- [ ] No layout shift after load
- [ ] `prefers-reduced-motion` respected
