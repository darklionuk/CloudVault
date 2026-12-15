-- Phase 07 — Realtime subscriptions + File Version Control
-- Never destroy previous versions (version rows kept forever; file updated to new version)

CREATE TABLE IF NOT EXISTS file_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  file_id uuid NOT NULL REFERENCES files(id) ON DELETE CASCADE,
  version_number int NOT NULL,
  storage_path text NOT NULL,
  created_by uuid NOT NULL REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  comment text,
  checksum text,
  UNIQUE(file_id, version_number)
);
ALTER TABLE file_versions ENABLE ROW LEVEL SECURITY;
CREATE POLICY file_versions_select_owner ON file_versions FOR SELECT USING (auth.uid() = created_by OR (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');
CREATE POLICY file_versions_insert_owner ON file_versions FOR INSERT WITH CHECK (auth.uid() = created_by);
CREATE POLICY file_versions_delete_admin ON file_versions FOR DELETE USING ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');
CREATE INDEX idx_file_versions_file ON file_versions(file_id);
CREATE INDEX idx_file_versions_version ON file_versions(version_number);
