---
name: supabase-senior
description: Supabase schema design, Row Level Security, auth, storage, and Edge Functions. Use when modelling Postgres tables, writing or debugging RLS policies, wiring Supabase Auth into an app, or when queries are slow or data is unexpectedly visible.
---

# Supabase

## Row Level Security is the security model

Enable RLS on every table in a public schema. A table without RLS behind the
anon key is world-readable and world-writable.

```sql
alter table public.documents enable row level security;

create policy "owners read their documents"
  on public.documents for select
  using ((select auth.uid()) = owner_id);

create policy "owners write their documents"
  on public.documents for insert
  with check ((select auth.uid()) = owner_id);
```

Rules that matter:

- `using` filters existing rows (SELECT/UPDATE/DELETE); `with check` validates new
  or modified rows (INSERT/UPDATE). Update policies need both.
- Wrap `auth.uid()` in a subselect — `(select auth.uid())` is evaluated once per
  query instead of once per row, which is a large difference on big tables.
- Write a separate policy per operation. A single `for all` policy is almost
  always wrong for writes.
- Index every column a policy filters on, or RLS becomes a full scan.
- Never use the `service_role` key in client code. It bypasses RLS entirely and
  belongs only in server environments.

Test policies by querying as a real user, not as the postgres role — the postgres
role bypasses RLS and will make a broken policy look fine.

## Schema

- `uuid` primary keys with `default gen_random_uuid()`.
- `timestamptz` for every timestamp, never `timestamp`.
- Foreign keys with explicit `on delete` behaviour — decide cascade vs restrict
  deliberately.
- `check` constraints for enums and ranges; the database is the last line of defence.
- Keep app tables in `public`, internal helpers in a `private` schema that is not
  exposed through the API.

## Queries

- Select columns explicitly. `select('*')` over a wide table with joins is the
  usual cause of a slow page.
- Use nested selects for related data instead of a second round trip:
  `.select('id, title, comments(id, body)')`.
- `.range()` for pagination; the default limit will surprise you at scale.
- Push aggregation into Postgres functions (`rpc`) rather than fetching rows to
  count them in JavaScript.

## Auth

- Session handling belongs in middleware for SSR apps; refresh tokens must be
  written back to cookies or users get logged out mid-session.
- `getUser()` verifies the JWT with the auth server; `getSession()` only reads
  local storage. Authorize with `getUser()`, never `getSession()`.
- Store profile data in a `profiles` table keyed by `auth.users.id`, populated by
  a trigger on signup. Do not write app data into `auth.users`.

## Storage

- Buckets are private by default — keep them that way and issue signed URLs.
- Storage has its own RLS policies on `storage.objects`; enabling RLS on your
  tables does not cover files.
- Validate content type and size server-side; the client-side check is a hint.

## Edge Functions

- Verify the JWT inside the function; do not trust a user id passed in the body.
- Keep secrets in function environment variables, never in the client bundle.
- Return structured errors with real status codes so the client can branch.

## Migrations

Use the CLI (`supabase migration new`) and commit the SQL. Changes made in the
dashboard are invisible to your team and lost between environments.

## Review checklist

- [ ] RLS enabled on every public table, with per-operation policies
- [ ] `(select auth.uid())` form used inside policies
- [ ] Policy filter columns indexed
- [ ] No `service_role` key reachable from the browser
- [ ] Authorization based on `getUser()`
- [ ] Every schema change captured as a committed migration
