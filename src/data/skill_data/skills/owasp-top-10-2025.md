---
name: owasp-top-10-2025
description: OWASP Top 10 review checklist for web applications — broken access control, injection, cryptographic failures, SSRF, misconfiguration, and supply chain risk. Use when reviewing code for vulnerabilities, hardening an endpoint, or preparing a security assessment.
---

# OWASP Top 10 — Review Guide

Work through this against a specific endpoint or diff. Findings need a concrete
exploit path, not a category name.

## A01 Broken Access Control

The most common and most damaging class.

- Check authorization on the **server**, for **every** request, on the **object**
  being touched — not just the route.
- Insecure direct object reference: `GET /api/invoices/1042` must verify the
  invoice belongs to the caller. Sequential ids make this trivially exploitable.
- Enforce deny-by-default; a new route should be inaccessible until explicitly
  opened.
- Never trust a role, tenant id, or user id sent from the client.

```js
// BAD
const invoice = await db.invoice.findUnique({ where: { id } })

// BETTER
const invoice = await db.invoice.findFirst({ where: { id, ownerId: session.userId } })
```

## A02 Cryptographic Failures

- TLS everywhere, HSTS enabled, no mixed content.
- Passwords: Argon2id or bcrypt (cost ≥ 12). Never SHA-family, never unsalted.
- Use AES-GCM or libsodium for encryption; never ECB, never a hand-rolled scheme.
- Secrets come from a secret manager or environment, never from source control.
- Random values for tokens come from a CSPRNG (`crypto.randomUUID`,
  `crypto.getRandomValues`), never `Math.random()`.

## A03 Injection

- Parameterized queries only. String-concatenated SQL is a finding regardless of
  how the input "can't" contain quotes.
- Command execution: pass an argument array, never a shell string.
- XSS: escape by default, and treat `dangerouslySetInnerHTML` / `innerHTML` as a
  finding unless the value passes through DOMPurify.
- Set a strict Content-Security-Policy; it turns many XSS bugs into non-events.

## A04 Insecure Design

Ask what the abuse case is. Rate limits on auth and expensive endpoints, lockout
or backoff on repeated failures, and separation of duties for destructive actions.

## A05 Security Misconfiguration

- No default credentials, no debug mode, no stack traces in production responses.
- Security headers: `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`,
  `Referrer-Policy`, `Content-Security-Policy`, `X-Frame-Options` or CSP
  `frame-ancestors`.
- CORS: an explicit origin allowlist. `Access-Control-Allow-Origin: *` combined
  with credentials is a vulnerability.
- Cloud storage buckets and admin panels closed by default.

## A06 Vulnerable Components

- `npm audit` / `pip-audit` / `mvn dependency-check` in CI, failing on high.
- Pin versions and commit the lockfile.
- Remove unused dependencies; every one is attack surface you don't monitor.

## A07 Authentication Failures

- Sessions: `HttpOnly`, `Secure`, `SameSite=Lax` or `Strict`; regenerate the id on
  login and invalidate on logout.
- MFA for privileged accounts.
- Password reset tokens are single-use, short-lived, and unguessable.
- Uniform responses on login failure — "no such user" is an enumeration oracle.

## A08 Integrity Failures

- Never `eval` or deserialize untrusted input into objects.
- Verify signatures on webhooks and on anything downloaded at runtime.
- Use subresource integrity for third-party scripts.

## A09 Logging and Monitoring Failures

- Log authentication events, authorization denials, and admin actions.
- Never log passwords, tokens, card numbers, or full PII.
- Alert on spikes in 401/403 and on privilege changes.

## A10 Server-Side Request Forgery

- Validate outbound URLs against an allowlist of hosts and schemes.
- Block private ranges (`127.0.0.0/8`, `10/8`, `169.254.169.254`) after DNS
  resolution, not before — a hostname can resolve to a private address.
- Disable redirects, or re-validate after each hop.

## Reporting

For each finding record: the file and line, the exploit path, the impact, and the
smallest fix. A list of categories with no reachable path is noise.
