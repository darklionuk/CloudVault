//! CLOUDVAULT desktop entry point.
//!
//! Thin binary wrapper: all logic lives in `lib.rs` so it can be unit-tested.

#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    cloudvault_lib::run();
}
