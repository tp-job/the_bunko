# The Bunko

A browsable library of AI-agent assets — skills, prompts, rules, tools, and known issues — that you copy and paste straight into your own project.

Every entry is a real file on disk, not a snippet in a database. When you click **Copy** on a skill, you get the exact `SKILL.md` an agent runtime would load. When you export a rule set, you get an `AGENTS.md` your team and your agents can both read. No accounts, no API, no lock-in.

**Current contents:** 28 skills · 13 prompts · 25 rules across 3 sets · 80 tools · 2 known issues

---

## Quick start

```bash
npm ci
```

```bash
npm run dev
```

Open the printed URL (Vite's default is `http://localhost:5173`). There is no backend, no `.env`, and no seed step — content is compiled into the bundle at build time.

| Script | What it does |
|---|---|
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | `tsc -b` typecheck, then production build to `dist/` |
| `npm run lint` | ESLint across the repo |
| `npm run preview` | Serve the built `dist/` locally |

Requires **Node 20+** (enforced via `engines`).

---

## How content works

This is the load-bearing idea of the codebase: **content is markdown and JSON on disk, loaded at build time via `import.meta.glob`.** There is no CMS and no fetch layer. Adding content means adding a file.

```
src/data/
├── skill_data/
│   ├── skills/*.md          28 SKILL.md files — the product itself
│   ├── catalog.ts           presentation metadata, keyed by filename slug
│   └── index.ts             globs + parses → Skill[]
├── prompt_data/prompts/*.md 13 prompts — frontmatter + body
├── knownIssue_data/
│   └── known-issues/*.md    self-describing issue write-ups
├── rule_data/rule_data.json 3 rule sets (code, git, security)
├── tools/tools.json         80 curated external links
└── dashboardStats.ts        stats computed from the above — nothing fabricated
```

`src/lib/frontmatter.ts` is a minimal `---` block reader (flat `key: value`, quoted values, `>-` folded blocks). It is deliberately not a full YAML parser — keep frontmatter simple and it stays correct.

### Adding a skill

1. Drop `your-skill.md` into `src/data/skill_data/skills/`. The filename becomes the id.
2. Add a matching entry to `skillCatalog` in `src/data/skill_data/catalog.ts`.

**The build throws if step 2 is missing** — that's intentional, not a bug. Skills split metadata out into the catalog so the markdown stays a valid, copy-ready skill definition: nothing app-specific gets written into the file a user copies.

### Adding a prompt or known issue

One file, nothing else. These carry their own frontmatter because nothing outside this app consumes them:

```markdown
---
title: Code Review
description: Senior Engineer pull request review focused on correctness…
category: Review
tags: pull-request, diff, correctness
author: The Bunko
dateAdded: 2026-04-21
---

Act as a Senior Engineer doing a pull request review.
```

For prompts, the **body** is what gets copied — paste-ready text with no metadata attached. Known issues additionally use `area` and `impact` fields, which fall back to `other` / `low` on an unrecognised value rather than failing the build.

### Adding a rule

Edit `src/data/rule_data/rule_data.json`. Rules are structured (not markdown) because `src/lib/ruleMarkdown.ts` renders them into an exportable `AGENTS.md`. Each rule carries a severity — `required` (blocks merge), `recommended` (deviate only with a stated reason), or `avoid` (has caused real incidents).

---

## Architecture

**Stack:** React 19 (React Compiler enabled) · TypeScript · Vite 8 · Tailwind v4 · React Router 7 · Radix primitives · Recharts · Lucide + Material Symbols.

```
src/
├── App.tsx        all routes
├── layouts/       DashboardLayout, PageShell, nav, footer
├── pages/         one file per route
├── components/    cards, charts, search, copy/download buttons
│   └── ui/        button, card, badge, input (CVA-based primitives)
├── lib/           frontmatter, clipboard, rule→markdown, preferences
├── types/         one file per content type
└── data/          see above
```

Routing splits in two: `/` is a standalone public landing page; everything else renders inside `DashboardLayout` with the sidebar. Unmatched paths redirect to `/`.

User preferences (density, reduced motion) live in `localStorage` under `bunko:preferences` via a context in `src/lib/preferences.tsx` — no server state anywhere in the app.

---

## Deployment

Deployed as a static site on Render (`render.yaml`). Two things in that config are easy to break:

- **The SPA rewrite.** `/*` → `/index.html` is what makes `BrowserRouter` deep links work. Remove it and a hard refresh on `/library/foo` returns 404.
- **The CSP.** `script-src 'self'` with no `unsafe-inline`. Adding a CDN script or inline handler will be blocked in production but work fine in dev — verify against a real build.

CI (`.github/workflows/ci.yml`) runs on every push and PR to `main`: `npm ci` → `lint` → `build` → `npm audit --audit-level=high`. All four must pass.

---

## Gotchas

- **`npm run build` warns about a >500kB chunk.** Expected at the current size, tracked in `/known-issues`, not a regression to chase.
- **A skill without a catalog entry fails the build**, not silently. See "Adding a skill".
- **Dev and production differ on CSP.** The header is only applied by Render, so CSP violations don't surface locally.
- **React Compiler is on** (`babel-plugin-react-compiler`), which slows dev and build. That's the tradeoff, not a misconfiguration.

---

## Conventions

The project's own rules are the ones it publishes — read them at `/rules` in the running app, or export them as `AGENTS.md`. Highlights that matter for contributions: comments explain *why*, not *what*; content files stay valid standalone artifacts; the dashboard shows real computed numbers only, never invented metrics.
