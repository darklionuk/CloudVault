# supabase/tests

Database & security tests (SQL / pgTAP-style assertions).

- RLS policy tests: normal user cannot mutate originals; anon is blocked; admin can.
- Storage policy tests: signed-URL access only after permission check.
- Migration smoke tests: schema applies cleanly on a fresh database.

Run via the Supabase connector (`execute_query`) or `supabase db test` in CI.
Tests must never bypass RLS to pass.
