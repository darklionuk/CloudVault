import { Cloud } from "lucide-react";
import type { ReactNode } from "react";
import { APP_NAME } from "@/lib/constants";

export interface AppLayoutProps {
  children: ReactNode;
  minimal?: boolean;
}

export function AppLayout({ children, minimal }: AppLayoutProps) {
  if (minimal) {
    return (
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <header className="flex h-16 items-center gap-3 border-b border-slate-200 px-4 dark:border-slate-800">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
            <Cloud size={20} aria-hidden />
          </span>
          <h1 className="text-base font-bold">{APP_NAME}</h1>
        </header>
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">{children}</main>
      </div>
    );
  }
  return <div className="flex min-h-full flex-col">{children}</div>;
}
