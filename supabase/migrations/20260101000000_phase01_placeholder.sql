-- CLOUDVAULT — Phase 01 placeholder migration.
--
-- Intentionally a no-op: Phase 01 scaffolds the project structure only.
-- The real schema (profiles, folders, files, RLS policies, storage buckets)
-- is introduced in Phase 03/04 once the Supabase project is created.
--
-- This file exists so the migrations pipeline, naming convention, and CI
-- checks are exercised from day one. It contains no DDL.

select 1 as phase01_placeholder;
