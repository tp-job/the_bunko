---
name: google-design-system
description: Material Design 3 implementation guidance — color roles, dynamic theming, type scale, elevation, shape, and component behaviour. Use when building an interface on Material 3, mapping brand colors into MD3 tokens, or reviewing a Material implementation for correctness.
---

# Material Design 3

## Color roles, not color values

MD3's core idea: components reference **roles**, never hex codes. A role is a
pair — a surface and the content that sits on it.

| Role | Pairs with | Used for |
| --- | --- | --- |
| `primary` | `on-primary` | Main action, active state |
| `primary-container` | `on-primary-container` | Emphasised but not dominant |
| `secondary` / `tertiary` | `on-*` | Supporting accents |
| `surface` | `on-surface` | Page and card backgrounds |
| `surface-variant` | `on-surface-variant` | Muted text, dividers |
| `error` | `on-error` | Destructive and invalid states |
| `outline` / `outline-variant` | — | Borders, separators |

Always use the paired `on-` role for content. That pairing is what guarantees
contrast, and it is what makes light/dark switching a one-line change.

Surface containers give elevation without shadows:
`surface-container-lowest → low → default → high → highest`.

```css
:root {
  --color-primary: #e6fd54;
  --color-on-primary: #1a1a00;
  --color-surface: #0e0e0e;
  --color-on-surface: #f5f5f5;
  --color-outline-variant: #484848;
}
```

## Generating a scheme

Feed one source color into the MD3 algorithm (`@material/material-color-utilities`)
and it produces tonal palettes at 13 stops, then maps them to roles for light and
dark. Hand-picking role values breaks the contrast guarantees — generate, then
override individual roles only where the brand demands it.

## Type scale

Five roles, three sizes each: Display, Headline, Title, Body, Label.

- Display — one per screen at most, for a hero number or title
- Headline — section headings
- Title — card and dialog headings, list item primary text
- Body — paragraphs and list secondary text
- Label — buttons, chips, tabs, overlines

Use the role, not the pixel size, so a scale change is global.

## Shape

A shape scale of none / extra-small / small / medium / large / extra-large / full,
applied consistently: buttons and chips take `full`, cards `medium`, dialogs and
sheets `large`. Shape is an expressive lever — a rounder scale reads friendlier,
a squarer one more technical — but it must be consistent within a product.

## Elevation

MD3 prefers tonal elevation (a lighter surface container) over drop shadows,
especially in dark theme where shadows are nearly invisible. Reserve real shadows
for elements that float above content: menus, dialogs, FABs.

## Components

- **Buttons** — one filled button per view, for the primary action. Tonal and
  outlined for secondary, text for tertiary.
- **FAB** — the single most important action on the screen; never two.
- **Navigation** — bar for 3–5 destinations on mobile, rail for tablet, drawer
  for 6+ on desktop.
- **Cards** — filled, elevated, or outlined; pick one variant per surface.

## Accessibility

- 48 dp minimum touch target, even when the visual control is smaller.
- State layers (hover 8%, focus 10%, pressed 10%) give feedback without changing
  the base color.
- Motion follows MD3 easing tokens: emphasised for large transitions, standard
  for small ones.

## Review checklist

- [ ] No raw hex outside the token layer
- [ ] Every foreground uses its paired `on-` role
- [ ] Type uses named roles, not ad-hoc sizes
- [ ] One filled button and at most one FAB per view
- [ ] Dark theme uses surface containers, not shadows, for depth
