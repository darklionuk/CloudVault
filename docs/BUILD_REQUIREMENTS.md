# CLOUDVAULT — Build Requirements (External)

> **Arena.ai sandbox note (Phase 01 finding):** The Arena sandbox cannot run
> native Tauri/Rust builds. Rust (`cargo`/`rustc`) is not installed, `rustup`
> (`static.rust-lang.org`) and `apt` (`deb.debian.org`) are blocked by the
> sandbox network allowlist (only `github.com`, `registry.npmjs.org`,
> `pypi.org` are reachable), and WebKitGTK system libraries are absent.
> Therefore Rust checks (`cargo fmt --check`, `cargo clippy`, `cargo test`,
> `tauri build`) are **BLOCKED locally** and are verified in **GitHub Actions
> CI** (`.github/workflows/ci.yml`) on every push. Frontend checks
> (TypeScript, ESLint, Vitest, Vite build) run fully in the sandbox.
> Nothing here is faked: local Rust status is reported as BLOCKED, CI as the
> source of truth.

## Prerequisites

| Tool | Version | Install |
|---|---|---|
| Node.js | ≥ 20 (22 LTS recommended) | https://nodejs.org |
| npm | ≥ 10 | bundled with Node |
| Rust | ≥ 1.77.2 (stable) | https://rustup.rs |
| Tauri CLI | 2.x (via npm) | `npm i -D @tauri-apps/cli` (already in devDependencies) |

## Linux (Debian/Ubuntu) system dependencies

Tauri 2 needs WebKitGTK and friends. On Debian 12 / Ubuntu 22.04+:

```bash
sudo apt update
sudo apt install -y \
  libwebkit2gtk-4.1-dev \
  build-essential \
  curl \
  wget \
  file \
  libxdo-dev \
  libssl-dev \
  libayatana-appindicator3-dev \
  librsvg2-dev
```

## Windows

- Install Rust via rustup (MSVC toolchain), Node 20+, and the
  [WebView2](https://developer.microsoft.com/en-us/microsoft-edge/webview2/)
  runtime (preinstalled on Windows 10/11).
- Install the [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/)
  with "Desktop development with C++".

## macOS (not a Phase 01 target, for completeness)

```bash
xcode-select --install
```

## Verify your setup

```bash
npm install
npm run check          # typecheck + lint + tests + frontend build
npm run rust:fmt       # cargo fmt --check
npm run rust:clippy    # cargo clippy -D warnings
npm run rust:test      # cargo test
npm run tauri:dev      # native desktop window
npm run tauri:build    # production installers
```

## CI

GitHub Actions (`.github/workflows/ci.yml`) runs on every push/PR:

- **Frontend job** (Ubuntu): `npm ci`, typecheck, lint, tests, build.
- **Rust job** (Ubuntu + Windows): installs Rust + system deps, then
  `cargo fmt --check`, `cargo clippy`, `cargo test`, `cargo check`.

If CI is red, the phase is not complete — fix and re-push.
