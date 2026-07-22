---
name: lighthouse
description: Diagnose and fix Lighthouse, PageSpeed, and Core Web Vitals failures across Performance, Accessibility, Best Practices, and SEO. Use when a report shows red scores, when LCP/CLS/INP/TBT regress, or for a pre-launch audit on both mobile and desktop.
---

# Lighthouse Score Optimization

## Order of work

Fix in this order — later items depend on earlier ones being stable.

1. Accessibility and SEO (cheap, deterministic, no regressions)
2. Best Practices (mostly config and headers)
3. Largest Contentful Paint
4. Cumulative Layout Shift
5. Total Blocking Time / Interaction to Next Paint

Always test mobile *and* desktop. Mobile throttles CPU 4× — a desktop-green site
is routinely mobile-red.

## Largest Contentful Paint

Target under 2.5 s. LCP is almost always an image or a web font.

- Find the LCP element in the report; it is named explicitly.
- Preload it: `<link rel="preload" as="image" fetchpriority="high" href="...">`.
- Serve modern formats (AVIF/WebP) with correct `sizes` so mobile never downloads
  a desktop-width image.
- Never lazy-load the LCP image — that is the single most common own-goal.
- Self-host fonts, subset them, and use `font-display: swap` with a metric-matched
  fallback.
- Eliminate render-blocking CSS/JS in `<head>`; inline the critical rules only.

## Cumulative Layout Shift

Target under 0.1.

- Every `<img>` and `<video>` gets `width`/`height` or `aspect-ratio`.
- Reserve height for banners, ads, and async-loaded blocks before they arrive.
- Never inject content above existing content after paint.
- Animate `transform` and `opacity` only — animating `top`/`height` shifts layout.

## Total Blocking Time and INP

Target TBT under 200 ms, INP under 200 ms.

- Cut unused JavaScript first; the Coverage panel shows exactly how much.
- Code-split by route, then dynamic-import heavy widgets (charts, editors, maps).
- Defer third-party tags; load analytics after the load event, and audit anything
  that costs more than 30 kB.
- Break long tasks with `scheduler.yield()` or chunked work.
- Debounce expensive input handlers; keep them off the critical path.

## Accessibility

These are the audits that fail most often and are trivial to fix:

- Color contrast below 4.5:1 for body text, 3:1 for large text and UI borders
- Buttons and links with no accessible name (icon-only controls need `aria-label`)
- Form inputs with no associated `<label>`
- Missing `lang` on `<html>`
- Non-sequential heading levels
- Focus states removed by a blanket `outline: none`

An automated pass is not an accessibility review. Tab through the page and confirm
every interactive element is reachable and visibly focused.

## SEO and Best Practices

- Unique `<title>` and `<meta name="description">` per route
- `<meta name="viewport" content="width=device-width, initial-scale=1">`
- Crawlable links (`<a href>`, not a click handler on a `<div>`)
- HTTPS everywhere, no mixed content, no console errors
- No deprecated APIs; a valid `robots.txt` and canonical URLs

## Cold starts

If the host sleeps (free tiers on Render, Fly, Heroku), the first request can eat
several seconds and tank every load metric. Measure a warm run, then either keep
the instance warm or serve the shell statically from a CDN.

## Verify

Re-run with a clean profile, no extensions, and the same throttling settings.
Compare against field data (CrUX) — lab scores that disagree with real users mean
the lab config is wrong, not the users.
