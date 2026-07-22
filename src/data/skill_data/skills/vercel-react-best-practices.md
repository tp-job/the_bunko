---
name: vercel-react-best-practices
description: React and Next.js patterns for correctness and speed on Vercel. Use when writing or reviewing React components, hooks, data fetching, Server/Client Component boundaries, caching, or when a page re-renders too often, ships too much JavaScript, or waterfalls on data.
---

# React + Next.js Best Practices

## When to apply

Reach for this when reviewing a component, adding data fetching, debugging a
re-render storm, or before shipping a route to production.

## Server first, client only when needed

Every component is a Server Component until it needs interactivity. `'use client'`
is a boundary, not a file-level habit — everything imported below it ships to the
browser.

- Push `'use client'` as far down the tree as possible.
- Pass server-fetched data down as props instead of refetching on the client.
- Never put `'use client'` in a shared `index.ts` barrel file; it poisons every
  re-export.

```tsx
// BAD — the whole page becomes a Client Component for one button
'use client'
export default async function Page() { ... }

// BETTER — only the button is interactive
export default async function Page() {
  const items = await getItems()
  return <><ItemTable items={items} /><AddButton /></>
}
```

## Data fetching

- Fetch in parallel. Sequential `await`s create waterfalls:
  `const [a, b] = await Promise.all([getA(), getB()])`.
- Fetch where the data is used, not at the top of the tree — the framework
  dedupes identical requests within a render.
- Wrap slow, independent sections in `<Suspense>` so the shell streams first.
- Never fetch in `useEffect` for data that could be fetched on the server.

## Re-render control

Measure before optimizing. Use React DevTools Profiler and the "why did this
render" highlight.

- Derive state during render instead of syncing it in `useEffect`.
- Lift expensive computation into `useMemo` only after profiling shows it matters.
- Prefer passing primitives over freshly-allocated objects to memoized children.
- `key` changes remount a component — use it to reset state instead of an effect.

## Effects

Most `useEffect` calls are wrong. An effect is for synchronizing with an external
system (subscriptions, timers, non-React widgets). It is not for:

- transforming data for rendering — do it during render
- responding to a user event — do it in the handler
- resetting state on prop change — use `key`

Always return a cleanup function for subscriptions and timers.

## Bundle discipline

- `next/dynamic` for heavy, below-the-fold, or conditionally-rendered widgets.
- Import icons and utilities individually, never `import * as`.
- Check `.next/analyze` output before adding a dependency over ~20 kB gzipped.
- Use `next/image` with explicit `width`/`height` to avoid layout shift.

## Caching and revalidation

- Be explicit: set `revalidate` or `cache` on every fetch rather than relying on
  defaults that change between versions.
- Tag mutable data (`next: { tags: ['posts'] }`) and call `revalidateTag` from
  the mutation that changes it.
- Anything user-specific must be uncached; a leaked cached response is a data
  breach, not a performance bug.

## Review checklist

- [ ] No `'use client'` above a component that could stay on the server
- [ ] No sequential awaits that could be `Promise.all`
- [ ] No `useEffect` that only transforms props into state
- [ ] Every list has a stable `key` that is not the array index
- [ ] Images have dimensions; fonts use `next/font`
- [ ] User-specific responses are not cached
