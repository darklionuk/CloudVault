// TypeScript types for the Supabase database (Phase 03 — real schema)
export interface Profile {
  id: string; // uuid (references auth.users)
  full_name: string | null;
  email: string;
  avatar_url: string | null;
  role: "admin" | "user";
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Folder {
  id: string;
  name: string;
  parent_id: string | null;
  owner_id: string; // auth.users.id
  created_at: string;
  updated_at: string;
}

export interface FileRecord {
  id: string;
  name: string;
  folder_id: string | null;
  owner_id: string;
  file_type: string;
  size_bytes: number;
  storage_path: string;
  version: number;
  favorite: boolean;
  trashed: boolean;
  created_at: string;
  updated_at: string;
}

export interface ReviewRecord {
  id: string;
  file_id: string;
  user_id: string;
  rating: number;
  comment: string;
  created_at: string;
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Omit<Profile, "created_at" | "updated_at"> &
          Partial<Pick<Profile, "created_at" | "updated_at">>;
        Update: Partial<Profile>;
      };
      folders: {
        Row: Folder;
        Insert: Omit<Folder, "created_at" | "updated_at">;
        Update: Partial<Folder>;
      };
      files: {
        Row: FileRecord;
        Insert: Omit<FileRecord, "created_at" | "updated_at">;
        Update: Partial<FileRecord>;
      };
      reviews: {
        Row: ReviewRecord;
        Insert: Omit<ReviewRecord, "created_at">;
        Update: Partial<ReviewRecord>;
      };
    };
    Views: { [key: string]: never };
    Functions: { [key: string]: never };
    Enums: { [key: string]: never };
    CompositeTypes: { [key: string]: never };
  };
}
