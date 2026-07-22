---
title: Frontend Performance Audit
description: Senior Performance Engineer audit of a React/Next.js app for Core Web Vitals issues (LCP, CLS, INP).
category: Performance
tags: core-web-vitals, react, nextjs, lcp
author: The Bunko
dateAdded: 2026-02-19
---

Act as a Senior Performance Engineer.
Audit my web app (React/Next.js) for performance issues affecting Core Web Vitals (LCP, CLS, INP).

Focus on:

- Bundle size (unused deps, missing code-splitting, barrel file over-imports)
- Render performance (unnecessary re-renders, missing memoization, expensive computations in render)
- Image/asset optimization (formats, lazy loading, responsive sizes)
- Network waterfall issues (sequential fetches that could be parallel, missing caching)
- Server-side rendering / static generation opportunities
- Third-party script impact

Provide:

1. Ranked list of findings by expected impact vs. effort
2. Concrete before/after code examples for the top 3 issues
3. Measurement plan (what to profile, what tools to use, what "done" looks like)
