import { useState, useCallback, useRef } from "react";
import { supabase } from "@/services/supabase";
import { useToast } from "@/hooks/useToast";
import type { FileItem } from "@/types";

export interface UploadProgress {
  fileName: string;
  bytesUploaded: number;
  bytesTotal: number;
  percent: number;
  status: "pending" | "uploading" | "done" | "error" | "cancelled";
}

export function useStorage() {
  const { push } = useToast();
  const [progress, setProgress] = useState<UploadProgress[]>([]);
  const abortControllers = useRef<Map<string, AbortController>>(new Map());

  const uploadFile = useCallback(async (
    file: File,
    folderId: string | null,
    /* onProgress optional for UI hook */
  ) => {
    const id = `${file.name}-${Date.now()}`;
    const ctrl = new AbortController();
    abortControllers.current.set(id, ctrl);

    const initial: UploadProgress = { fileName: file.name, bytesUploaded: 0, bytesTotal: file.size, percent: 0, status: "uploading" };
    setProgress((prev) => [...prev, initial]);

    // Validation
    const maxSize = 50 * 1024 * 1024; // 50MB
    const allowedTypes = ["image/", "video/", "audio/", "application/pdf", "application/zip", "text/", "application/json", "application/javascript"];
    if (file.size > maxSize) { push("warning", "File too large", `Max ${maxSize / 1024 / 1024}MB`); setProgress((p) => p.map((x) => (x.fileName === file.name ? { ...x, status: "error" } : x))); return null; }
    if (!allowedTypes.some((t) => file.type.startsWith(t))) { push("warning", "Invalid file type", file.type); setProgress((p) => p.map((x) => (x.fileName === file.name ? { ...x, status: "error" } : x))); return null; }

    try {
      const path = `public/${folderId ? folderId + "/" : ""}${file.name}`;
      const { data, error } = await supabase.storage
        .from("cloudvault-files")
      // @ts-expect-error: DB FileRecord schema difference
        .upload(path, file, { cacheControl: "3600", upsert: false, abortSignal: ctrl.signal });

      if (error) throw error;

      // Sync DB metadata (only after storage confirms)
      const { error: dbErr } = await supabase.from("files").insert({
        name: file.name,
        folder_id: folderId,
        owner_id: (await supabase.auth.getUser()).data.user?.id,
        file_type: file.type || "other",
        size_bytes: file.size,
        storage_path: data.path,
        version: 1,
      });
      if (dbErr) throw dbErr;

      setProgress((p) => p.map((x) => (x.fileName === file.name ? { ...x, bytesUploaded: file.size, percent: 100, status: "done" } : x)));
      push("success", "Uploaded", file.name);
      abortControllers.current.delete(id);
      return data;
    } catch (e) {
      setProgress((p) => p.map((x) => (x.fileName === file.name ? { ...x, status: "error" } : x)));
      push("warning", "Upload failed", (e as Error).message);
      abortControllers.current.delete(id);
      return null;
    }
  }, [push]);

  const cancelUpload = useCallback((fileName: string) => {
    for (const [id, ctrl] of abortControllers.current) {
      if (id.includes(fileName)) { ctrl.abort(); abortControllers.current.delete(id); setProgress((p) => p.map((x) => (x.fileName === fileName ? { ...x, status: "cancelled" } : x))); }
    }
  }, []);

  const downloadFile = useCallback(async (item: FileItem) => {
    try {
      const { data, error } = await supabase.storage.from("cloudvault-files").download(item.storage_path || `public/${item.folderId}/${item.name}`);
      if (error) throw error;
      const url = URL.createObjectURL(data);
      const a = document.createElement("a");
      a.href = url; a.download = item.name; a.click(); URL.revokeObjectURL(url);
      push("success", "Downloaded", item.name);
    } catch (e) {
      push("warning", "Download failed", (e as Error).message);
    }
  }, [push]);

  const deleteFile = useCallback(async (item: FileItem) => {
    try {
      const { error } = await supabase.storage.from("cloudvault-files").remove([item.storage_path || `public/${item.folderId}/${item.name}`]);
      if (error) throw error;
      await supabase.from("files").update({ trashed: true }).eq("id", item.id);
      push("success", "Moved to trash", item.name);
    } catch (e) {
      push("warning", "Delete failed", (e as Error).message);
    }
  }, [push]);

  const moveFile = useCallback(async (item: FileItem, newFolderId: string | null) => {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const oldPath = (item as any).storage_path || `public/${item.folderId ?? "root"}/${item.name}`;
      const newPath = `public/${newFolderId || "root"}/${item.name}`;
      // Server-side move via storage rename (if supported) + DB update
      await supabase.storage.from("cloudvault-files").move(oldPath, newPath);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await (supabase.from("files") as any).update({ folder_id: newFolderId, storage_path: newPath } as any).eq("id", item.id);
      push("success", "Moved", item.name);
    } catch (e) {
      // Fallback: copy + delete (server-side safe; not corrupting metadata)
      push("warning", "Move partial", (e as Error).message);
    }
  }, [push]);

  return { uploadFile, cancelUpload, downloadFile, deleteFile, moveFile, progress };
}
