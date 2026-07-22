---
name: vercel-cli-with-tokens
description: Non-interactive Vercel CLI usage with access tokens for CI, scripts, and agents. Use when automating deploys, pulling environment variables in a pipeline, inspecting deployment logs from the terminal, or when the CLI blocks on a login prompt.
---

# Vercel CLI with Tokens

## Why tokens

The CLI opens a browser to authenticate by default, which blocks in CI, in
containers, and in any automated run. A token makes every command non-interactive.

Create one at **Account Settings → Tokens**, scoped to the smallest team and the
shortest expiry that fits the job.

## Setup

```bash
export VERCEL_TOKEN="…"          # never commit this
export VERCEL_ORG_ID="team_…"
export VERCEL_PROJECT_ID="prj_…"
```

`ORG_ID` and `PROJECT_ID` come from `.vercel/project.json` after a local
`vercel link`. Commit neither the token nor the `.vercel` directory.

Every command then takes `--token "$VERCEL_TOKEN"`. Add `--yes` to skip
confirmation prompts.

## Common commands

```bash
# Link an existing project without prompts
vercel link --yes --token "$VERCEL_TOKEN" --project my-app

# Pull env vars for a given environment
vercel env pull .env.local --environment=preview --token "$VERCEL_TOKEN" --yes

# Build locally, then deploy the prebuilt output
vercel build --token "$VERCEL_TOKEN"
vercel deploy --prebuilt --token "$VERCEL_TOKEN" --yes

# Production deploy
vercel deploy --prebuilt --prod --token "$VERCEL_TOKEN" --yes

# Inspect and roll back
vercel ls --token "$VERCEL_TOKEN"
vercel inspect <deployment-url> --token "$VERCEL_TOKEN"
vercel promote <deployment-url> --token "$VERCEL_TOKEN" --yes
vercel logs <deployment-url> --token "$VERCEL_TOKEN"
```

`vercel build` + `vercel deploy --prebuilt` is the pattern to prefer in CI: the
build runs in your pipeline where you can cache and inspect it, and the artifact
that gets promoted is the one you tested.

## Environment variables from the CLI

```bash
vercel env add API_KEY production --token "$VERCEL_TOKEN"       # reads from stdin
vercel env ls --token "$VERCEL_TOKEN"
vercel env rm API_KEY production --yes --token "$VERCEL_TOKEN"
```

Pipe the value in rather than typing it, so it never lands in shell history:

```bash
printf '%s' "$SECRET" | vercel env add API_KEY production --token "$VERCEL_TOKEN"
```

## Token hygiene

- Store the token in the CI provider's secret store, never in a workflow file.
- Scope per-project where the plan allows it.
- Set an expiry and rotate on schedule; revoke immediately when someone leaves.
- Mask it in logs — most CI systems do this only for registered secrets.
- A token grants deploy rights to everything in its scope. Treat it as production
  credentials, because it is.

## Troubleshooting

| Symptom | Cause |
| --- | --- |
| Prompt appears despite `--token` | Missing `--yes`, or the command needs `--scope <team>` |
| `Project not found` | `VERCEL_ORG_ID`/`VERCEL_PROJECT_ID` unset or from another team |
| `Forbidden` | Token scoped to a different team, expired, or revoked |
| Env vars empty after pull | Wrong `--environment`; values differ per scope |
| Deploy succeeds but serves old code | Deployed without `--prod`, so it landed on a preview URL |
