//! System commands: health check + app version.
//!
//! These prove the frontend ↔ Rust IPC bridge works end-to-end.

use serde::Serialize;
use std::time::{SystemTime, UNIX_EPOCH};

/// Health payload returned to the frontend.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct HealthStatus {
    pub ok: bool,
    pub message: String,
    pub timestamp: String,
}

/// Build a health status. Pure function so it is unit-testable without Tauri.
pub fn build_health_status() -> HealthStatus {
    let secs = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_secs())
        .unwrap_or(0);
    HealthStatus {
        ok: true,
        message: "CLOUDVAULT Rust core is running".to_string(),
        timestamp: secs.to_string(),
    }
}

/// Tauri command: `get_health` — frontend calls this on startup.
#[tauri::command]
pub fn get_health() -> HealthStatus {
    build_health_status()
}

/// Tauri command: `get_app_version` — returns the crate version.
#[tauri::command]
pub fn get_app_version() -> String {
    env!("CARGO_PKG_VERSION").to_string()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn health_status_is_ok() {
        let status = build_health_status();
        assert!(status.ok);
        assert!(!status.message.is_empty());
        assert!(!status.timestamp.is_empty());
    }

    #[test]
    fn app_version_is_not_empty() {
        let version = get_app_version();
        assert!(!version.is_empty());
        // Semver-ish: contains at least one dot (e.g. "0.1.0")
        assert!(
            version.contains('.'),
            "version should be semver-like, got: {version}"
        );
    }
}
