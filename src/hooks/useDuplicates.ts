import { useMemo } from "react";

export function useDuplicates(files: { name: string; folderId: string | null }[]) {
  return useMemo(() => {
    const counts: Record<string, number> = {};
    files.forEach((f) => {
      const key = `${f.folderId ?? "root"}/${f.name}`;
      counts[key] = (counts[key] || 0) + 1;
    });
    return Object.entries(counts).filter(([, c]) => c > 1).map(([key]) => key);
  }, [files]);
}
