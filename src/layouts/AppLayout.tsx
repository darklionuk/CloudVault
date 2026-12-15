import type { ReactNode } from "react";
import { Cloud } from "lucide-react";
import { APP_NAME, APP_TAGLINE } from "@/lib/constants";

export interface AppLayoutProps {
  children: ReactNode;
}

/** Primary application shell: header + content area. */
export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex min-h-full flex-col">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
            <Cloud size={20} aria-hidden />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-bold tracking-wide">{APP_NAME}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{APP_TAGLINE}</p>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>
      <footer className="border-t border-slate-200 py-4 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        {APP_NAME} · Phase 01 — Project Foundation
      </footer>
    </div>
  );
}
