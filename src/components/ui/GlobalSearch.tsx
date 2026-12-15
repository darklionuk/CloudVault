import { useState, useMemo } from "react";
import { Search, Command, X } from "lucide-react";
import { cn } from "@/lib/utils";

type SearchScope = "all" | "files" | "folders" | "reviews";

export interface SearchItem {
  id: string;
  type: SearchScope;
  name: string;
  meta: string;
  folderName?: string;
}

export function GlobalSearch({
  open,
  onClose,
  items,
  onSelect,
}: {
  open: boolean;
  onClose: () => void;
  items: SearchItem[];
  onSelect?: (item: SearchItem) => void;
}) {
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState<SearchScope>("all");

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return [];
    return items.filter((i) => {
      const inScope = scope === "all" || i.type === scope;
      return inScope && (i.name.toLowerCase().includes(q) || i.meta.toLowerCase().includes(q));
    }).slice(0, 10);
  }, [items, query, scope]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[95] flex items-start justify-center bg-slate-950/50 pt-[20vh] px-4 backdrop-blur-sm" onClick={onClose}>
      <div
        className="w-full max-w-xl animate-scale-in rounded-2xl border border-slate-200 bg-white shadow-popover dark:border-slate-700 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <Search size={18} className="text-slate-400" aria-hidden />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") onClose();
              if (e.key === "Enter" && filtered[0]) { onSelect?.(filtered[0]); onClose(); }
            }}
            placeholder="Search files, folders, reviews…"
            className="flex-1 bg-transparent text-base outline-none placeholder:text-slate-400"
          />
          <button onClick={onClose} aria-label="Close" className="rounded p-1 text-slate-400 hover:text-slate-600"><X size={16} /></button>
        </div>
        <div className="flex gap-2 px-4 pt-2">
          {(["all", "files", "folders", "reviews"] as SearchScope[]).map((s) => (
            <button key={s} onClick={() => setScope(s)} className={cn("rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors", scope === s ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300")}>
              {s}
            </button>
          ))}
        </div>
        <div className="max-h-80 overflow-y-auto px-2 py-2">
          {filtered.length === 0 && query && <p className="px-3 py-4 text-sm text-slate-400">No results.</p>}
          {filtered.map((item) => (
            <button key={item.id} onClick={() => { onSelect?.(item); onClose(); }} className="w-full text-left rounded-lg px-3 py-2 hover:bg-slate-50 dark:hover:bg-slate-800">
              <p className="text-sm font-medium">{item.name}</p>
              <p className="text-xs text-slate-500">{item.meta} {item.folderName ? `· ${item.folderName}` : ""}</p>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 border-t border-slate-200 px-4 py-2 text-[11px] text-slate-400 dark:border-slate-800">
          <span className="flex items-center gap-0.5"><Command size={10} /> K</span> to open · <span>↑↓</span> navigate · <span>⏎</span> select · <span>Esc</span> close
        </div>
      </div>
    </div>
  );
}
