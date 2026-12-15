import { X, Download, Star, Share2 } from "lucide-react";
import type { FileItem } from "@/types";
import { formatBytes, formatDate } from "@/lib/format";
import { FileIcon } from "./FileIcon";
import { Badge, RatingStars } from "@/components/ui";
import { useToast } from "@/hooks/useToast";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <span className="text-xs text-slate-500 dark:text-slate-400">{label}</span>
      <span className="truncate text-sm font-medium">{value}</span>
    </div>
  );
}

/** Slide-over details panel for the selected file. */
export function FileDetailsPanel({
  file,
  onClose,
}: {
  file: FileItem | null;
  onClose: () => void;
}) {
  const { push } = useToast();
  if (!file) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-[85] flex w-full max-w-sm animate-slide-in flex-col border-l border-slate-200 bg-white shadow-popover dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
        <h2 className="text-base font-semibold">File details</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details panel"
          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <X size={18} aria-hidden />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5">
        <div className="mb-5 flex flex-col items-center text-center">
          <FileIcon kind={file.kind} size={36} className="mb-3 h-20 w-20 rounded-2xl" />
          <p className="w-full truncate text-base font-semibold" title={file.name}>
            {file.name}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <Badge tone="brand">v{file.version}</Badge>
            {file.favorite && <Badge tone="warning">Favorite</Badge>}
            {file.trashed && <Badge tone="danger">In trash</Badge>}
          </div>
          {file.rating > 0 && <RatingStars rating={file.rating} size={16} className="mt-3" />}
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          <Row label="Size" value={formatBytes(file.sizeBytes)} />
          <Row label="Modified" value={formatDate(file.modifiedAt)} />
          <Row label="Owner" value={file.owner} />
          <Row label="Reviews" value={String(file.reviewsCount)} />
          <Row label="Folder" value={file.folderId ?? "Root"} />
        </div>
      </div>

      <div className="flex gap-2 border-t border-slate-200 px-5 py-4 dark:border-slate-800">
        <button
          type="button"
          onClick={() => push("success", "Download started (preview)", file.name)}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-brand-600 px-3 py-2 text-sm font-medium text-white hover:bg-brand-700"
        >
          <Download size={15} aria-hidden /> Download
        </button>
        <button
          type="button"
          onClick={() => push("info", "Favorite toggled (preview)", file.name)}
          aria-label="Toggle favorite"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
        >
          <Star size={16} aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => push("info", "Share link copied (preview)", file.name)}
          aria-label="Share file"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
        >
          <Share2 size={16} aria-hidden />
        </button>
      </div>
    </div>
  );
}
