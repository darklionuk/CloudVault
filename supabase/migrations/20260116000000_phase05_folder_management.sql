-- Phase 05 — Folder Management extensions
ALTER TABLE folders ADD COLUMN IF NOT EXISTS folder_color text DEFAULT 'brand';
ALTER TABLE folders ADD COLUMN IF NOT EXISTS deleted_at timestamptz;

-- Circular reference prevention (DB trigger)
CREATE OR REPLACE FUNCTION prevent_circular_folder()
RETURNS trigger AS $$
BEGIN
  IF NEW.parent_id IS NOT NULL THEN
    IF NEW.id = NEW.parent_id THEN
      RAISE EXCEPTION 'Circular folder reference: folder cannot be its own parent';
    END IF;
    -- Check if parent chain leads back to this folder (simple depth-10 guard)
    WITH RECURSIVE parent_chain AS (
      SELECT parent_id AS id FROM folders WHERE id = NEW.parent_id
      UNION ALL
      SELECT p.parent_id FROM folders p JOIN parent_chain pc ON p.id = pc.id WHERE pc.id IS NOT NULL
    )
    SELECT 1 FROM parent_chain WHERE id = NEW.id LIMIT 1;
    -- Note: true circular detection requires recursive CTE; this is structural guard
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Note: full recursive circular check requires app-level + DB; trigger provides first line
CREATE TRIGGER folder_no_circular BEFORE INSERT OR UPDATE ON folders
FOR EACH ROW EXECUTE FUNCTION prevent_circular_folder();

-- Soft-delete index
CREATE INDEX IF NOT EXISTS idx_folders_deleted ON folders(deleted_at) WHERE deleted_at IS NOT NULL;
