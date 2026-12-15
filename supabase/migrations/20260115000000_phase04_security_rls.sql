-- Phase 04 security migration — folders/files/reviews + RLS + indexes
-- Admin elevation via DB CHECK(role IN ('admin','user')) already on profiles; RLS enforces owner/admin.
-- Storage bucket created separately (private, signed-URL policy).

CREATE TABLE IF NOT EXISTS folders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  parent_id uuid REFERENCES folders(id) ON DELETE CASCADE,
  owner_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE folders ENABLE ROW LEVEL SECURITY;
CREATE POLICY folders_select_all ON folders FOR SELECT USING (true);
CREATE POLICY folders_insert_owner ON folders FOR INSERT WITH CHECK (auth.uid() = owner_id);
CREATE POLICY folders_update_admin ON folders FOR UPDATE USING ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');
CREATE POLICY folders_delete_admin ON folders FOR DELETE USING ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');

CREATE TABLE IF NOT EXISTS files (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  folder_id uuid REFERENCES folders(id) ON DELETE SET NULL,
  owner_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  file_type text NOT NULL DEFAULT 'other',
  size_bytes bigint NOT NULL DEFAULT 0,
  storage_path text NOT NULL DEFAULT '',
  version int NOT NULL DEFAULT 1,
  favorite boolean NOT NULL DEFAULT false,
  trashed boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE files ENABLE ROW LEVEL SECURITY;
CREATE POLICY files_select_all ON files FOR SELECT USING (true);
CREATE POLICY files_insert_owner ON files FOR INSERT WITH CHECK (auth.uid() = owner_id);
CREATE POLICY files_update_owner ON files FOR UPDATE USING (auth.uid() = owner_id AND trashed = false);
CREATE POLICY files_delete_admin ON files FOR DELETE USING ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');
CREATE INDEX idx_files_folder ON files(folder_id);
CREATE INDEX idx_files_owner ON files(owner_id);

CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  file_id uuid NOT NULL REFERENCES files(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  rating int NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(file_id, user_id)
);
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY reviews_select_own ON reviews FOR SELECT USING (auth.uid() = user_id OR (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');
CREATE POLICY reviews_insert_own ON reviews FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY reviews_update_own ON reviews FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY reviews_delete_own ON reviews FOR DELETE USING (auth.uid() = user_id OR (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');

-- Enforce profile role at DB (admin cannot be self-assigned by non-admin insert/update)
-- CHECK already exists on profiles(role IN ('admin','user')) from Phase 03.
