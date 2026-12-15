# supabase/functions

Supabase Edge Functions (Deno). Privileged operations live here — never in the desktop app.

Planned functions (later phases):

- `mint-signed-url` — permission-checked signed download URLs
- `admin-users` — admin-only user management
- `enforce-quota` — storage quota checks on upload

Each function is a folder with `index.ts` + `deno.json`. The `service_role`
key is available to functions via `Deno.env` secrets only — never committed.
