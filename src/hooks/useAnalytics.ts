import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/services/supabase";
import type { FileRecord } from "@/types/supabase";

export interface AnalyticsSnapshot {
  totalFiles: number;
  totalFolders: number;
  totalUsers: number;
  storageUsedBytes: number;
  storageTotalBytes: number;
  fileTypeCounts: { [key: string]: number };
  folderCount: number;
  uploadCount: number;
  downloadCount: number;
  topDownloaded: Array<{ id: string; name: string; downloads: number }>;
  topReviewed: Array<{ id: string; name: string; reviews: number }>;
  topRated: Array<{ id: string; name: string; rating: number }>;
  userActivity: Array<{ user: string; count: number }>;
  reviewAnalytics: Array<{ rating: number; count: number }>;
}

export function useAnalytics() {
  const [data, setData] = useState<AnalyticsSnapshot | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchAnalytics = useCallback(async () => {
    setLoading(true);
    try {
      const { data: files } = await supabase.from("files").select("id,name,file_type,size_bytes,folder_id,version").limit(200);
      const { data: folders } = await supabase.from("folders").select("id,name,parent_id").limit(100);
      const { data: profiles } = await supabase.from("profiles").select("id,role").limit(50);
      const { data: reviews } = await supabase.from("reviews").select("id,file_id,rating,user_id").limit(200) as { data: { id: string; file_id: string; rating: number; user_id: string }[] | null };

      const fileTypeCounts: { [k: string]: number } = {};
      let storageUsed = 0;
      (files || []).forEach((f: FileRecord) => {
        fileTypeCounts[f.file_type || "other"] = (fileTypeCounts[f.file_type || "other"] || 0) + 1;
        storageUsed += f.size_bytes || 0;
      });

      const reviewRatings: { [rating: number]: number } = {};
      (reviews || []).forEach((r) => { reviewRatings[r.rating || 0] = (reviewRatings[r.rating || 0] || 0) + 1; });

      setData({
        totalFiles: files?.length || 0,
        totalFolders: folders?.length || 0,
        totalUsers: profiles?.length || 0,
        storageUsedBytes: storageUsed,
        storageTotalBytes: 50 * 1024 * 1024 * 1024,
        fileTypeCounts,
        folderCount: folders?.length || 0,
        uploadCount: files?.length || 0,
        downloadCount: 0,
        topDownloaded: [],
        topReviewed: (reviews || []).reduce((acc, r) => {
          const f = files?.find((x) => x.id === r.file_id);
          if (!f) return acc;
          const existing = acc.find((a) => a.id === f.id);
          if (existing) existing.reviews += 1; else acc.push({ id: f.id, name: f.name, reviews: 1 });
          return acc;
        }, [] as AnalyticsSnapshot["topReviewed"]).sort((a, b) => b.reviews - a.reviews).slice(0, 5),
        topRated: (reviews || []).reduce((acc, r) => {
          const f = files?.find((x) => x.id === r.file_id);
          if (!f) return acc;
          const existing = acc.find((a) => a.id === f.id);
          if (existing) existing.rating = Math.max(existing.rating, r.rating || 0); else acc.push({ id: f.id, name: f.name, rating: r.rating || 0 });
          return acc;
        }, [] as AnalyticsSnapshot["topRated"]).sort((a, b) => b.rating - a.rating).slice(0, 5),
        userActivity: (reviews || []).reduce((acc, r) => {
          const entry = acc.find((a) => a.user === r.user_id);
          if (entry) entry.count += 1; else acc.push({ user: r.user_id || "Unknown", count: 1 });
          return acc;
        }, [] as AnalyticsSnapshot["userActivity"]).sort((a, b) => b.count - a.count).slice(0, 5),
        reviewAnalytics: Object.entries(reviewRatings).map(([rating, count]) => ({ rating: Number(rating), count })),
      });
    } catch {
      // Graceful fallback — analytics are best-effort; RLS may block partial queries
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchAnalytics(); }, [fetchAnalytics]);
  return { data, loading, refresh: fetchAnalytics };
}