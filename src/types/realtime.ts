import type { FileRecord } from "@/types/supabase";

export interface VersionItem {
  id: string;
  file_id: string;
  version_number: number;
  storage_path: string;
  created_by: string;
  created_at: string;
  comment: string | null;
  checksum: string | null;
}

export type RealtimeTable = "files" | "folders" | "reviews" | "profiles" | "file_versions";
