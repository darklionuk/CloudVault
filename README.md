# CLOUDVAULT

**Your Files. Your Cloud. Your Control.**

A premium desktop cloud file management application for **Windows 10/11** and **Linux**,
built with **Tauri 2 + Rust + React + TypeScript + Tailwind CSS + Supabase**.

Browse, preview, download, search, favorite, and review cloud files from a secure
native desktop app — with role-based access (Admin / Normal User) enforced by
Supabase Row Level Security, never by UI hiding alone.

---

## Status

| Phase | Name                         | Status         |
| ----- | ---------------------------- | -------------- |
| 01    | Project Foundation           | ✅ This commit |
| 02    | Professional UI/UX           | ⏳ Next        |
| 03    | Supabase Integration & Auth  | ⏳             |
| 04    | Security & Role Management   | ⏳             |
| 05    | Folder Management            | ⏳             |
| 06    | File Management              | ⏳             |
| 07    | Realtime & Version Control   | ⏳             |
| 08    | Reviews & Ratings            | ⏳             |
| 09    | Search & Productivity        | ⏳             |
| 10    | Analytics & Notifications    | ⏳             |
| 11    | Advanced Features            | ⏳             |
| 12    | Testing & Production Release | ⏳             |

## Tech Stack

- **Desktop:** Tauri 2, Rust (≥ 1.77.2)
- **Frontend:** React 19, TypeScript 5, Vite 6, Tailwind CSS 3, Lucide icons
- **Backend:** Supabase (PostgreSQL 17, Auth, Storage, Realtime, RLS, Edge Functions)
- **Tests:** Vitest + Testing Library (frontend), `cargo test` (Rust), GitHub Actions CI

## Quick Start

### Prerequisites

See [docs/BUILD_REQUIREMENTS.md](docs/BUILD_REQUIREMENTS.md) — Node ≥ 20, Rust ≥ 1.77.2,
plus Linux WebKitGTK system libraries. **Note:** the Arena.ai sandbox cannot run
native Rust/Tauri builds (no Rust toolchain, blocked network); Rust verification
happens in GitHub Actions CI. Frontend checks run anywhere Node runs.

### Run

```bash
npm install
npm run tauri:dev     # native desktop window (needs Rust + system deps)
npm run dev           # browser-only frontend (no Rust IPC)
```

### Checks (run before every commit)

```bash
npm run check         # typecheck + lint + tests + frontend build
npm run rust:fmt      # cargo fmt --check
npm run rust:clippy   # cargo clippy -D warnings
npm run rust:test     # cargo test
```

## Project Structure

```
CloudVault/
├── src/                    # React + TypeScript frontend
│   ├── app/                # App root, providers, router
│   ├── components/         # Shared UI components
│   ├── layouts/            # App shell layouts
│   ├── pages/              # Route pages
│   ├── features/           # Feature slices (files, folders, reviews…)
│   ├── hooks/              # Shared hooks
│   ├── services/           # Supabase client, Tauri IPC wrappers
│   ├── lib/                # Utils, constants, formatters
│   ├── types/              # Shared TypeScript types
│   └── styles/             # Global Tailwind styles
├── src-tauri/              # Rust + Tauri 2 backend
│   ├── src/                # main.rs, lib.rs, commands/
│   ├── capabilities/       # Tauri permission capabilities
│   └── icons/              # App icons
├── supabase/               # Migrations, Edge Functions, DB tests
├── docs/                   # Build requirements & guides
├── .github/workflows/      # CI (frontend + Rust on Ubuntu/Windows)
├── .env.example            # Env template (anon key only — never service_role)
└── package.json
```

## Environment Variables

Copy `.env.example` to `.env.local` and fill in your Supabase project values:

```bash
cp .env.example .env.local
```

| Variable                 | Purpose                                                  |
| ------------------------ | -------------------------------------------------------- |
| `VITE_SUPABASE_URL`      | Supabase project URL                                     |
| `VITE_SUPABASE_ANON_KEY` | Anon/publishable key (safe for client, protected by RLS) |

> ⚠️ **Never** commit `.env.local` or the `service_role` key. The desktop app
> only ever uses the anon key; privileged operations go through Edge Functions.

## Roles

- **Admin:** full control over files, folders, users, storage, reviews, settings.
- **Normal User:** browse, download, preview, search, favorite, review — but
  **never modify original files/folders** (enforced by RLS + Edge Functions).

## Development Rules

- One phase at a time; preserve existing functionality.
- Real Supabase data, no permanent mocks.
- Safe, versioned migrations in `supabase/migrations/`.
- Backend authorization always; never bypass security policies to pass tests.
- Commit + push only after all applicable checks pass.

## License

MIT — see [LICENSE](LICENSE).
