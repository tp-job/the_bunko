---
name: security
description: Secure coding defaults for application development — input validation, secrets handling, authentication, authorization, and dependency hygiene. Use when writing code that touches user input, credentials, payments, personal data, or file uploads.
---

# Secure Defaults

Apply while writing, not after. Retrofitting security is where bugs survive.

## Trust boundaries

Anything that crosses a process boundary is untrusted: request bodies, query
params, headers, cookies, webhooks, environment-supplied config, files, and
responses from third-party APIs.

Validate at the boundary with a schema, then work with typed data downstream.

```ts
const Body = z.object({
  email: z.string().email().max(254),
  quantity: z.number().int().positive().max(100),
})
const { email, quantity } = Body.parse(await req.json())
```

Allowlist, never denylist. Enumerate what is permitted; blocking "bad" values
always misses a case.

## Secrets

- Never in source control, never in the client bundle, never in a URL.
- Read from environment or a secret manager at runtime.
- Different secrets per environment; a shared staging/production key means a
  staging compromise is a production compromise.
- Rotate on any suspicion, and make rotation a routine you have practised.
- Scan history with `gitleaks` before making a repository public.

Anything prefixed `NEXT_PUBLIC_`, `VITE_`, or `REACT_APP_` is public. Treat it as
printed on the homepage.

## Authentication

- Hash passwords with Argon2id or bcrypt at cost 12+.
- Sessions in `HttpOnly`, `Secure`, `SameSite` cookies. A token in `localStorage`
  is readable by any XSS.
- Rotate the session id on privilege change; invalidate server-side on logout.
- Rate-limit and back off on repeated failures, keyed by account *and* by IP.

## Authorization

Check on every request, against the specific object:

1. Is the caller authenticated?
2. Do they have the role for this action?
3. Do they own — or have a grant on — this specific record?

Step 3 is the one that gets skipped. Enforce it in the query, not in an `if`
after fetching.

## Data handling

- Collect the minimum. Data you don't store can't leak.
- Encrypt sensitive fields at rest; TLS in transit, no exceptions.
- Redact secrets and PII from logs and error reports at the logger, not at each
  call site.
- Return generic errors to clients; keep detail in server logs.

## File uploads

- Validate type by content sniffing, not by extension or client-supplied MIME.
- Cap size before reading the stream into memory.
- Store outside the web root with a generated name; never serve from a
  user-controlled path.
- Serve with `Content-Disposition: attachment` and a restrictive CSP.

## Dependencies

- Audit in CI and fail on high severity.
- Commit lockfiles; pin exact versions for anything with a build hook.
- Review new dependencies for maintenance, install scripts, and transitive weight.

## Before shipping

- [ ] No secret in the repo, the bundle, or a log line
- [ ] Every input validated by a schema at the boundary
- [ ] Every query scoped to the caller's ownership
- [ ] Parameterized queries; no string-built SQL or shell commands
- [ ] Security headers and a CSP set
- [ ] Rate limits on auth and expensive endpoints
- [ ] Errors leak nothing about internals
