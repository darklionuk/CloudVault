import { NavLink } from "react-router-dom";
import {
  Cloud,
  LayoutDashboard,
  Files,
  FolderOpen,
  Clock,
  Star,
  MessageSquare,
  Trash2,
  Users,
  ScrollText,
  BarChart3,
  Settings,
  ChevronsLeft,
  ChevronsRight,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { APP_NAME } from "@/lib/constants";
import type { UserRole } from "@/types";

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  adminOnly?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/files", label: "All Files", icon: Files },
  { to: "/folders", label: "My Folders", icon: FolderOpen },
  { to: "/recent", label: "Recent Files", icon: Clock },
  { to: "/favorites", label: "Favorites", icon: Star },
  { to: "/reviews", label: "Reviews", icon: MessageSquare },
  { to: "/recycle", label: "Recycle Bin", icon: Trash2 },
  { to: "/users", label: "User Management", icon: Users, adminOnly: true },
  { to: "/activity", label: "Activity Logs", icon: ScrollText, adminOnly: true },
  { to: "/analytics", label: "Storage Analytics", icon: BarChart3, adminOnly: true },
  { to: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar({
  collapsed,
  onToggle,
  role,
}: {
  collapsed: boolean;
  onToggle: () => void;
  role: UserRole;
}) {
  const items = NAV_ITEMS.filter((i) => !i.adminOnly || role === "admin");

  return (
    <aside
      aria-label="Primary navigation"
      className={cn(
        "flex h-full shrink-0 flex-col border-r border-slate-200 bg-white transition-all duration-300 dark:border-slate-800 dark:bg-slate-900",
        collapsed ? "w-16" : "w-60",
      )}
    >
      {/* Brand */}
      <div className="flex h-16 items-center gap-2.5 border-b border-slate-200 px-4 dark:border-slate-800">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-white">
          <Cloud size={20} aria-hidden />
        </span>
        {!collapsed && (
          <div className="min-w-0 leading-tight">
            <p className="truncate text-sm font-bold tracking-wide">{APP_NAME}</p>
            <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
              {role === "admin" ? "Admin console" : "My cloud"}
            </p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2 py-3">
        <ul className="space-y-0.5">
          {items.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === "/"}
                title={collapsed ? item.label : undefined}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    collapsed && "justify-center px-0",
                    isActive
                      ? "bg-brand-600 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white",
                  )
                }
              >
                <item.icon size={18} className="shrink-0" aria-hidden />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Collapse toggle */}
      <div className="border-t border-slate-200 p-2 dark:border-slate-800">
        <button
          type="button"
          onClick={onToggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={collapsed ? "Expand" : "Collapse"}
          className="flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
        >
          {collapsed ? (
            <ChevronsRight size={18} aria-hidden />
          ) : (
            <>
              <ChevronsLeft size={18} aria-hidden />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
