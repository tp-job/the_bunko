# The Bunko

The showcase site for the [agent-skill](https://github.com/tp-job/agent_skill) Claude Code plugin: a short summary of each skill and a guide to installing and using it. It also hosts prompts, rules, tools, and known issues that you can copy into your own project.

**Current contents:** 37 skill summaries · 13 prompts · 92 rules across 5 sets · 80 tools · 2 known issues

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
│   ├── agent-skills.json    one summary per skill in the agent-skill plugin
│   └── index.ts             adds source links and commands → Skill[]
├── plugin.ts                install and update commands
├── prompt_data/prompts/*.md 13 prompts — frontmatter + body
├── knownIssue_data/
│   └── known-issues/*.md    self-describing issue write-ups
├── rule_data/rule_data.json 5 rule sets (code, git, security, database, ci)
├── tools/tools.json         80 curated external links
└── dashboardStats.ts        stats computed from the above — nothing fabricated
```

`src/lib/frontmatter.ts` is a minimal `---` block reader (flat `key: value`, quoted values, `>-` folded blocks). It is deliberately not a full YAML parser — keep frontmatter simple and it stays correct.

### Updating the skills

The full `SKILL.md` files live in the plugin repository; this site holds summaries only. When a skill is added, renamed, or versioned there, edit its entry in `src/data/skill_data/agent-skills.json`. `id` is the skill folder name, `category` is `Hub`, `Core`, `Design`, `Web`, `Stack`, or `Knowledge`, and `hub` is set only on a specialist. An unknown category fails the app at load.

The `.md` files left in `skill_data/skills/` are older copies that nothing loads.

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

Edit `src/data/rule_data/rule_data.json`. Rules are structured (not markdown) because `src/lib/ruleMarkdown.ts` renders them into an exportable `AGENTS.md`. Each rule carries a severity — `required` (blocks merge), `recommended` (deviate only with a stated reason), or `avoid` (rejected in review).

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
- **Skill summaries are maintained by hand.** Nothing syncs them from the plugin repository. See "Updating the skills".
- **Dev and production differ on CSP.** The header is only applied by Render, so CSP violations don't surface locally.
- **React Compiler is on** (`babel-plugin-react-compiler`), which slows dev and build. That's the tradeoff, not a misconfiguration.

---

## Conventions

The published rules at `/rules` (also exportable as `AGENTS.md`) are team standards for client-and-server projects; this repository does not follow all of them yet (it uses default exports and merges into `main` without a `develop` branch). Highlights that matter for contributions: comments explain *why*, not *what*; content files stay valid standalone artifacts; the dashboard shows real computed numbers only, never invented metrics.
