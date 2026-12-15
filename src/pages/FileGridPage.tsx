import { useState } from "react";
import { LayoutGrid, List, Search } from "lucide-react";
import { GlobalSearch } from "@/components/ui/GlobalSearch";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";
import {
  FileCard,
  FileRow,
  ContextMenu,
  FileDetailsPanel,
  defaultFileActions,
} from "@/components/files";
import { Breadcrumb } from "@/components/layout";
import { EmptyState, Badge } from "@/components/ui";
import { previewFiles, previewFolders } from "@/services/previewData";
import type { FileItem, ViewMode } from "@/types";
import { FolderCard } from "@/components/files/FolderCard";

export function FileGridPage() {
  const [view, setView] = useState<ViewMode>("grid");
  const [selected, setSelected] = useState<FileItem | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [context, setContext] = useState<{ x: number; y: number; file: FileItem } | null>(null);
  useKeyboardShortcuts(() => setGlobalOpen(true));
  const [search, setSearch] = useState("");
  const [globalOpen, setGlobalOpen] = useState(false);

  const files = previewFiles.filter(
    (f) => f.name.toLowerCase().includes(search.toLowerCase()) && !f.trashed,
  );
  const folders = previewFolders.filter((f) => f.name.toLowerCase().includes(search.toLowerCase()));

  const openDetails = (f: FileItem) => {
    setSelected(f);
    setDetailOpen(true);
  };

  return (
    <div className="space-y-4">
      <GlobalSearch open={globalOpen} onClose={() => setGlobalOpen(false)} items={files.map(f => ({ id: f.id, type: "files" as const, name: f.name, meta: f.kind + " · " + (f.sizeBytes > 0 ? (f.sizeBytes/1024/1024).toFixed(1)+"MB" : "—"), folderName: f.folderId ?? "Root" }))} onSelect={(item: {id: string}) => { setSelected(files.find(x => x.id === item.id) || null); setDetailOpen(true); }} />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Breadcrumb items={[{ label: "All Files", onClick: () => {} }]} />
          <h1 className="text-2xl font-bold tracking-tight">All Files</h1>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search
              size={16}
              aria-hidden
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter files…"
              className="w-56 rounded-lg border border-slate-300 bg-white py-1.5 pl-8 pr-3 text-sm placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-slate-700 dark:bg-slate-900"
            />
          </div>
          <button
            type="button"
            onClick={() => setView(view === "grid" ? "list" : "grid")}
            aria-label={view === "grid" ? "Switch to list" : "Switch to grid"}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {view === "grid" ? (
              <List size={17} aria-hidden />
            ) : (
              <LayoutGrid size={17} aria-hidden />
            )}
          </button>
        </div>
      </div>

      {/* Folders row */}
      <section>
        <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Folders</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {folders.map((folder) => (
            <FolderCard key={folder.id} folder={folder} />
          ))}
        </div>
      </section>

      {/* Files */}
      <section>
        <div className="mb-2 flex items-center gap-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">Files</h2>
          <Badge tone="default">{files.length}</Badge>
        </div>
        {files.length === 0 ? (
          <EmptyState title="No files found" message="Try adjusting your filter." />
        ) : view === "grid" ? (
<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {files.map((file) => (
              <FileCard
                key={file.id}
                file={file}
                onSelect={() => openDetails(file)}
                onOpen={() => openDetails(file)}
                onContextMenu={(e, f) => {
                  e.preventDefault();
                  setContext({ x: e.clientX, y: e.clientY, file: f });
                }}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-slate-200 bg-white shadow-card dark:border-slate-800 dark:bg-slate-900">
            {files.map((file) => (
              <FileRow
                key={file.id}
                file={file}
                onSelect={() => openDetails(file)}
                onOpen={() => openDetails(file)}
                onContextMenu={(e, f) => {
                  e.preventDefault();
                  setContext({ x: e.clientX, y: e.clientY, file: f });
                }}
              />
            ))}
          </div>
        )}
      </section>

      {/* Context menu */}
      {context && (
        <ContextMenu
          x={context.x}
          y={context.y}
          actions={defaultFileActions({
            onPreview: () => openDetails(context.file),
            onDownload: () => {},
            onFavorite: () => {},
            onShare: () => {},
            onRename: () => {},
            onTrash: () => {},
          })}
          onClose={() => setContext(null)}
        />
      )}

      {/* Details panel */}
      {detailOpen && <FileDetailsPanel file={selected} onClose={() => setDetailOpen(false)} />}
    </div>
  );
}