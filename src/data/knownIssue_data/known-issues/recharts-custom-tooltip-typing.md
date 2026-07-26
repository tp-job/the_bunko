---
title: Recharts custom Tooltip content needs TooltipContentProps
description: >-
  A custom Tooltip `content` render function must be typed with
  `TooltipContentProps`, not `TooltipProps` — the two are not interchangeable
  in recharts v3.
area: build
impact: low
icon: bug_report
tags: recharts, typescript, charts
author: The Bunko
dateAdded: 2026-07-26
---

## Symptom

```
error TS2339: Property 'payload' does not exist on type 'TooltipProps<ValueType, NameType>'.
error TS2339: Property 'label' does not exist on type 'TooltipProps<ValueType, NameType>'.
```

Typing a custom tooltip component like this looks reasonable but fails to
compile:

```tsx
const CustomTooltip = ({ active, payload, label }: TooltipProps<ValueType, NameType>) => { ... }
```

## Cause

`TooltipProps` (exported from `recharts`) types the props you pass *into*
`<Tooltip />` — it deliberately omits `active`, `payload`, `label`, and
`coordinate`, since those are populated by recharts internally and read from
context, not supplied by the caller.

The type for what a custom `content` render function actually receives is a
different, wider type: `TooltipContentProps`, which extends `TooltipProps`
with `label`, `payload`, `coordinate`, `active`, and `accessibilityLayer`.

## Fix

```tsx
import type { TooltipContentProps } from 'recharts'
import type { NameType, ValueType } from 'recharts/types/component/DefaultTooltipContent'

const CustomTooltip = ({ active, payload, label }: TooltipContentProps<ValueType, NameType>) => { ... }
```

Pass the component by reference, not as a JSX element — `content={CustomTooltip}`,
not `content={<CustomTooltip />}`. The latter requires satisfying every
required prop on `TooltipContentProps` at the call site, which defeats the
point of letting recharts inject them.

Also note `payload[].dataKey` is typed as `DataKey<any>`, which can be a
function — if you use it as a React `key`, wrap it: `key={String(p.dataKey)}`.
