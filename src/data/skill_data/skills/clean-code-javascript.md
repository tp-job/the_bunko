---
name: clean-code-javascript
description: Readability and structure rules for JavaScript and TypeScript. Use when writing new modules, reviewing a diff, naming things, splitting long functions, handling errors, or when code "works but is hard to follow".
---

# Clean Code — JavaScript / TypeScript

## Naming

- Name by intent, not by type: `activeUsers`, not `userArray`.
- Booleans read as assertions: `isLoading`, `hasAccess`, `canRetry`.
- Functions start with a verb: `fetchInvoice`, `normalizeEmail`, `toCents`.
- No abbreviations that aren't domain terms. `req`/`res` are fine; `usrMgr` is not.
- Consistent vocabulary — pick `fetch`, `get`, or `load` and use it everywhere.

## Functions

A function should do one thing at one level of abstraction.

```js
// BAD — mixes orchestration, validation, and formatting
function submit(form) {
  if (!form.email.includes('@')) throw new Error('bad email')
  const body = { email: form.email.trim().toLowerCase(), name: form.name }
  return fetch('/api/signup', { method: 'POST', body: JSON.stringify(body) })
}

// BETTER — each step is nameable and testable
const submit = (form) => postSignup(toSignupPayload(validate(form)))
```

- Three or more parameters usually want an options object.
- Boolean parameters are a smell — they mean the function does two things.
- Return early. Guard clauses beat nested `if`/`else` pyramids.
- Prefer pure functions; isolate I/O at the edges of the module.

## Types

- No `any`. Use `unknown` at boundaries and narrow it explicitly.
- Model impossible states out of existence with discriminated unions:

```ts
type Result<T> =
  | { status: 'loading' }
  | { status: 'error'; error: Error }
  | { status: 'ready'; data: T }
```

- Derive types instead of restating them: `type Keys = keyof typeof config`.
- Parse external data (API responses, `localStorage`, env vars) before trusting it.

## Errors

- Throw `Error` subclasses with context, never strings.
- Catch only what you can handle; let the rest reach a boundary that reports it.
- Never swallow an error with an empty `catch {}` — log it or rethrow.
- Async functions that can fail should say so in their name or return a result type.

## Comments

Code says what; comments say why. Delete comments that restate the line below.
Keep the ones that record a decision, a constraint, or a non-obvious workaround.

```js
// Stripe rounds half-up; matching it here keeps our ledger reconciled.
const cents = Math.round(amount * 100)
```

## Modules

- One concern per file; the file name matches its main export.
- Avoid barrel files that re-export everything — they break tree shaking and
  create import cycles.
- Depend on interfaces, not concrete implementations, at module boundaries.

## Review checklist

- [ ] Every name would make sense to someone reading it cold
- [ ] No function longer than one screen or deeper than two levels of nesting
- [ ] No `any`, no non-null assertions added "just to compile"
- [ ] Errors carry context and are handled at a deliberate boundary
- [ ] No commented-out code left behind
