//! Tauri IPC commands exposed to the React frontend.
//!
//! Phase 01: foundation commands only (`get_health`, `get_app_version`).
//! Domain commands (files, folders, reviews…) are added in later phases.

pub mod system;

pub use system::{get_app_version, get_health};
