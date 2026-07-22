---
name: css-architecture
description: Scalable CSS and Tailwind structure — design tokens, layers, specificity, and dead-style cleanup. Use when styles are fighting each other, selectors need !important to win, class lists have grown unreadable, or when setting up a theme or design-token system.
---

# CSS Architecture

## Token layer first

Every color, space, radius, and duration is a token. Components consume tokens;
they never hardcode values.

```css
:root {
  --color-surface: #141414;
  --color-on-surface: #f5f5f5;
  --space-4: 1rem;
  --radius-lg: 0.75rem;
  --ease-out: cubic-bezier(0.2, 0, 0, 1);
}
```

Rules:

- Semantic names over literal ones: `--color-danger`, not `--color-red-500`.
- Two tiers — a raw palette, then semantic aliases that point at it. Themes
  reassign the aliases only.
- Tokens live in one file. If a hex code appears in a component, it is a bug.

## Specificity discipline

Keep everything at a single class of specificity so the cascade stays predictable.

- One class selector per rule. No `#id`, no `div.card > ul li a`.
- `!important` is only acceptable in utility classes that are meant to win.
- Use `@layer` to make override order explicit rather than relying on file order:

```css
@layer reset, tokens, base, components, utilities;
```

- Scope with data attributes for state: `[data-state="open"]`, not `.card.is-open.active`.

## Tailwind specifics

- Extract a component when the same 12-class string appears three times — via a
  React component, not `@apply`. `@apply` recreates the specificity problems
  utilities were meant to solve.
- Put tokens in `@theme` so utilities and custom CSS read the same values.
- Order matters for conflicting utilities; use `tailwind-merge` when composing
  class names from props.
- Use arbitrary values sparingly — each one is a token you failed to define.

## Layout

- Prefer flow, flexbox, and grid over absolute positioning.
- Container queries over viewport breakpoints for reusable components.
- Set `min-width: 0` on flex children that contain text, or they refuse to shrink.
- Reserve space for async content (`aspect-ratio`, explicit dimensions) to keep CLS at zero.

## Dark mode and theming

Style both schemes from tokens, never with duplicated component rules.

```css
@media (prefers-color-scheme: dark) { :root { --color-surface: #141414; } }
:root[data-theme='light'] { --color-surface: #ffffff; }
```

The explicit `data-theme` attribute must beat the media query in both directions,
or a manual toggle silently fails for half your users.

## Cleanup

- Delete a style the moment its component dies; orphaned CSS is never noticed later.
- Run a coverage pass (`Chrome DevTools → Coverage`) before a release.
- Any selector that needs a comment explaining why it wins should be rewritten.

## Review checklist

- [ ] No raw hex, px, or ms values outside the token file
- [ ] No `!important` outside utilities
- [ ] No selector deeper than one class
- [ ] Light and dark both derive from the same tokens
- [ ] Async content has reserved space
