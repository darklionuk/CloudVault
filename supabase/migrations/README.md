# supabase/migrations

Versioned SQL migrations — the **source of truth** for the database schema.

## Conventions

- One file per change: `YYYYMMDDHHMMSS_<snake_case_name>.sql`
- Every migration must be **safe and reversible** where possible.
- Always enable **Row Level Security** on new tables + write policies in the same migration.
- Never edit an already-applied migration — create a new one instead.
- Apply via the Supabase connector (`create_migration`) or `supabase db push`, then commit the file here.

## Phase 01

No schema yet. The first real migration (`profiles`, RLS, storage buckets)
lands in Phase 03/04 alongside the Supabase project creation.
