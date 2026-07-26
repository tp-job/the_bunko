---
title: Production bundle exceeds the 500kB chunk warning
description: >-
  `npm run build` warns that the main JS chunk exceeds 500kB — expected at the
  project's current size, not a regression to chase immediately.
area: build
impact: low
icon: inventory_2
tags: vite, bundle-size, code-splitting
author: The Bunko
dateAdded: 2026-07-26
---

## Symptom

```
dist/assets/index-XXXXXXXX.js   976.02 kB │ gzip: 305.35 kB

(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rolldownOptions.output.codeSplitting to improve chunking
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit
```

## Cause

Every route (`Homepage`, `DashboardPage`, all library/prompt/rules/tools
pages) is imported eagerly in `App.tsx`, and `recharts` alone accounts for a
meaningful share of the bundle. Vite's default warning threshold is 500kB
per chunk, and this app is a single chunk.

## Not urgent because

Gzip size (305kB) is what actually ships over the wire, and this is a
content-browsing SPA with no time-critical interaction gating on JS load —
unlike an e-commerce checkout or a dashboard with a hard TTI budget.

## If it needs fixing

Route-level code splitting is the correct fix, not raising the warning
threshold:

```tsx
const DashboardPage = lazy(() => import('./pages/DashboardPage'))
```

wrapped in a `<Suspense>` boundary in `App.tsx`. Do this if the bundle keeps
growing (each new library/prompt/tool page adds to this same chunk) or once
there's a real performance budget to hit, not preemptively.
