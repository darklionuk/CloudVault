/**
 * Shared application types.
 * Domain types below support the Phase 02 UI with temporary preview data;
 * they will be replaced by Supabase-backed types in Phase 03+.
 */

export type UserRole = "admin" | "user";

export interface AppInfo {
  name: string;
  version: string;
  tagline: string;
}

export interface HealthStatus {
  ok: boolean;
  message: string;
  timestamp: string;
}

/* ── Phase 02 UI domain types (preview) ─────────────────────────────── */

export type FileKind =
  "folder" | "image" | "video" | "audio" | "document" | "archive" | "code" | "other";

export interface FileItem {
  id: string;
  name: string;
  kind: FileKind;
  sizeBytes: number;
  folderId: string | null;
  modifiedAt: string;
  owner: string;
  favorite: boolean;
  trashed: boolean;
  version: number;
  rating: number; // 0–5, 0 = unrated
  reviewsCount: number;
}

export interface FolderItem {
  id: string;
  name: string;
  parentId: string | null;
  modifiedAt: string;
  fileCount: number;
  sizeBytes: number;
  folderColor?: string;
  deletedAt?: string;
}

export interface ReviewItem {
  id: string;
  fileId: string;
  fileName: string;
  author: string;
  rating: number; // 1–5
  comment: string;
  createdAt: string;
  mine: boolean;
}

export interface UserItem {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: "active" | "suspended";
  storageUsedBytes: number;
  joinedAt: string;
}

export interface ActivityItem {
  id: string;
  actor: string;
  action: string;
  target: string;
  createdAt: string;
  level: "info" | "warning" | "danger";
}

export interface StorageSlice {
  label: string;
  bytes: number;
  color: string; // tailwind bg class
}

export type ViewMode = "grid" | "list";

export type Theme = "dark" | "light";
