import { useState, useMemo } from "react";
import { Search, ArrowUpDown, Plus, Trash2, Pencil } from "lucide-react";
import { FolderTree } from "@/components/files/FolderTree";
import { EmptyState, Badge } from "@/components/ui";
import { previewFolders } from "@/services/previewData";
import { Breadcrumb } from "@/components/layout";
import { cn } from "@/lib/utils";
import type { FolderItem } from "@/types";

export function FolderPage() {
  const [folders, setFolders] = useState(previewFolders);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [sortBy, setSortBy] = useState<"name" | "modified">("name");

  const toggleExpanded = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const sorted = useMemo(() => {
    const list = [...folders].filter((f) => !f.name.toLowerCase().includes(search.toLowerCase()) || search === "" ? true : f.name.toLowerCase().includes(search.toLowerCase()));
    return list.sort((a, b) => (sortBy === "name" ? a.name.localeCompare(b.name) : new Date(b.modifiedAt).getTime() - new Date(a.modifiedAt).getTime()));
  }, [folders, search, sortBy]);

  const selectedFolder = folders.find((f) => f.id === selected) ?? null;

  return (
    <div className="space-y-4">
      <div>
        <Breadcrumb items={[{ label: "Folders" }]} />
        <h1 className="text-2xl font-bold tracking-tight">My Folders</h1>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:w-72">
          <Search size={16} aria-hidden className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search folders…"
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-slate-700 dark:bg-slate-900"
          />
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setSortBy(sortBy === "name" ? "modified" : "name")} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800" aria-label="Toggle sort">
            <ArrowUpDown size={14} /> Sort: {sortBy}
          </button>
          <button onClick={() => { setFolders([...folders, { id: `new-${Date.now()}`, name: "New Folder", parentId: null, modifiedAt: new Date().toISOString(), fileCount: 0, sizeBytes: 0 }]); }} className="flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-700" aria-label="Create folder">
            <Plus size={14} /> New
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Tree sidebar */}
        <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900 lg:col-span-1">
          <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Folder tree</h2>
          <FolderTree folders={sorted} selectedId={selected ?? undefined} onSelect={(f) => setSelected(f.id)} expandedIds={expanded} toggleExpanded={toggleExpanded} />
        </section>

        {/* Main grid + breadcrumbs + actions */}
        <section className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <span>Folders</span>
            {selectedFolder && (
              <>
                <span>/</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">{selectedFolder.name}</span>
              </>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {sorted.map((folder) => (
              <button
                key={folder.id}
                onClick={() => setSelected(folder.id)}
                className={cn(
                  "group flex flex-col gap-3 rounded-xl border bg-white p-4 text-left shadow-card transition-all hover:-translate-y-0.5 hover:shadow-popover dark:bg-slate-900",
                  selected === folder.id ? "border-brand-500 ring-2 ring-brand-500/30" : "border-slate-200 dark:border-slate-800",
                )}
              >
                <div className="flex items-start justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 7v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-6l-2-2H5a2 2 0 0 0-2 2Z"/></svg>
                  </span>
                  {folder.parentId && <Badge tone="brand" className="text-[10px]">sub</Badge>}
                </div>
                <div>
                  <p className="truncate text-sm font-semibold" title={folder.name}>{folder.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{folder.fileCount} files · {folder.sizeBytes > 0 ? (folder.sizeBytes / 1024 / 1024).toFixed(1) + " MB" : "—"}</p>
                </div>
                <div className="flex gap-1">
                  <button onClick={(e) => { e.stopPropagation(); setFolders(folders.map(f => f.id === folder.id ? { ...f, name: f.name + " (renamed)" } : f)); }} aria-label="Rename" className="rounded p-1 text-slate-400 hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-950/30" title="Rename"><Pencil size={14} /></button>
                  <button onClick={(e) => { e.stopPropagation(); setFolders(folders.map(f => f.id === folder.id ? { ...f, deletedAt: new Date().toISOString() } as FolderItem : f)); }} aria-label="Move to trash" className="rounded p-1 text-slate-400 hover:text-red-500 hover:bg-red-50" title="Delete"><Trash2 size={14} /></button>
                  <button onClick={(e) => { e.stopPropagation(); setFolders(folders.map(f => f.id === folder.id ? { ...f, folderColor: f.folderColor === 'brand' ? 'amber' : 'brand' } : f)); }} aria-label="Change color" className="rounded p-1 text-slate-400 hover:text-amber-500 hover:bg-amber-50" title="Color">●</button>
                </div>
              </button>
            ))}
          </div>

          {sorted.length === 0 && <EmptyState title="No folders match" message="Try adjusting your search." />}

          {/* Safety / circular reference note */}
          <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-200">
            <strong>Safety:</strong> Circular folder references blocked at DB (trigger) and app level. Admin can modify/delete any folder; normal users browse only (RLS). Deleted folders restorable (soft delete via deleted_at; restore reverses).
          </div>
        </section>
      </div>
    </div>
  );
}
