---
name: deploy-to-vercel
description: Ship a project to Vercel — build config, environment variables, preview and production promotion, domains, and deployment debugging. Use when setting up a first deploy, when a build passes locally but fails on Vercel, or when configuring env vars, redirects, or custom domains.
---

# Deploy to Vercel

## Pre-flight

Run the production build locally first. Most Vercel build failures reproduce with:

```bash
rm -rf node_modules .next dist && npm ci && npm run build
```

`npm ci` (not `install`) is what the platform runs — it respects the lockfile and
will surface a lockfile that has drifted from `package.json`.

## Project settings

Vercel autodetects most frameworks. Override only when the defaults are wrong:

- **Build command** — `npm run build`
- **Output directory** — `dist` for Vite, `.next` for Next.js
- **Install command** — leave default unless using a workspace tool
- **Node version** — set it explicitly in `package.json`:

```json
{ "engines": { "node": "22.x" } }
```

A Node version mismatch between local and remote is the most common cause of
"works on my machine" build failures.

## Environment variables

Three scopes: Production, Preview, Development. Set each one deliberately.

- Server-only secrets have no public prefix and are never read in client code.
- Anything prefixed `NEXT_PUBLIC_` / `VITE_` is inlined into the browser bundle
  at build time. Never put a secret behind one.
- Build-time variables require a redeploy to take effect; changing them in the
  dashboard does nothing until you rebuild.
- Pull them locally with `vercel env pull .env.local` so environments match.

## Previews and promotion

Every branch push gets a preview URL. The workflow that avoids surprises:

1. Push a branch → verify on the preview URL.
2. Point staging integrations (webhooks, OAuth callbacks) at the preview domain.
3. Merge to the production branch, or `vercel promote` an existing deployment.

Promoting an existing build ships the exact artifact you tested. Rebuilding on
merge does not.

Rollback is instant: pick the last good deployment and promote it. Do this before
debugging a production incident.

## Routing and headers

`vercel.json` covers redirects, rewrites, and headers for non-Next frameworks:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }],
  "headers": [{
    "source": "/assets/(.*)",
    "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }]
  }]
}
```

Single-page apps need the catch-all rewrite, or a hard refresh on a nested route
returns 404.

## Domains

- Add the domain, then create the DNS records Vercel shows. `CNAME` for
  subdomains, `A` to the given address for apex.
- TLS is provisioned automatically once DNS resolves; propagation can take up to
  an hour before the certificate issues.
- Set one canonical domain and redirect the rest, so analytics and SEO don't split.

## Debugging a failed deploy

1. Read the build log top to bottom — the first error is the real one.
2. `Module not found` on a case-different path: the build runs on Linux, which is
   case-sensitive. macOS and Windows are not.
3. Missing env var: it exists in Development but was never added to Production.
4. Out of memory: raise `NODE_OPTIONS=--max-old-space-size=4096` or split the build.
5. Timeouts on a serverless function: check the function log, not the build log.

## Checklist

- [ ] `npm ci && npm run build` passes on a clean tree
- [ ] Node version pinned in `engines`
- [ ] Env vars set for all three scopes; no secret behind a public prefix
- [ ] Preview URL verified before promotion
- [ ] Static assets cached immutably; HTML not cached
- [ ] A known-good deployment identified for rollback
