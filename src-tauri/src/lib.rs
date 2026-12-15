//! CLOUDVAULT — Tauri 2 application library.
//!
//! Phase 01: registers foundation IPC commands and the opener plugin.
//! Domain modules (files, folders, …) are added in later phases.

pub mod commands;

use commands::{get_app_version, get_health};

/// Entry point invoked by the Tauri runtime (see `main.rs`).
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![get_health, get_app_version])
        .run(tauri::generate_context!())
        .expect("error while running CLOUDVAULT");
}
