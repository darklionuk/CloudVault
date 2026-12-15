import { useState } from "react";
import { Bell, Search, Menu } from "lucide-react";
import { Avatar, ThemeToggle } from "@/components/ui";
import { useToast } from "@/hooks/useToast";

export function TopBar({
  onMenu,
  userName = "A. Perera",
  userRole = "Admin",
}: {
  onMenu?: () => void;
  userName?: string;
  userRole?: string;
}) {
  const [query, setQuery] = useState("");
  const { push } = useToast();

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    push(
      "info",
      "Search (preview)",
      `Searching for "${query.trim()}" — real search lands in Phase 09.`,
    );
  };

  return (
    <header className="flex h-16 shrink-0 items-center gap-3 border-b border-slate-200 bg-white/80 px-4 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
      {onMenu && (
        <button
          type="button"
          onClick={onMenu}
          aria-label="Toggle sidebar"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
        >
          <Menu size={18} aria-hidden />
        </button>
      )}

      {/* Search */}
      <form onSubmit={onSearch} role="search" className="relative w-full max-w-md">
        <Search
          size={16}
          aria-hidden
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search files, folders…"
          aria-label="Search files and folders"
          className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/30 dark:border-slate-700 dark:bg-slate-800 dark:focus:bg-slate-900"
        />
      </form>

      <div className="ml-auto flex items-center gap-2">
        <button
          type="button"
          aria-label="Notifications"
          title="Notifications"
          onClick={() => push("info", "Notifications (preview)", "No new notifications.")}
          className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <Bell size={17} aria-hidden />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" aria-hidden />
        </button>
        <ThemeToggle />
        <div className="ml-1 flex items-center gap-2.5">
          <Avatar name={userName} />
          <div className="hidden leading-tight sm:block">
            <p className="text-sm font-semibold">{userName}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{userRole}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
