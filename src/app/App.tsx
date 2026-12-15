import { Routes, Route, Navigate } from "react-router-dom";
import { Sidebar, TopBar } from "@/components/layout";
import { ThemeProvider } from "@/hooks/useTheme";
import { ToastProvider } from "@/hooks/useToast";
import { useSidebar } from "@/hooks/useSidebar";
import { DashboardPage } from "@/pages/DashboardPage";
import { FileGridPage } from "@/pages/FileGridPage";
import { FolderPage } from "@/pages/FolderPage";
import { FavoritesPage } from "@/pages/FavoritesPage";
import { RecentPage } from "@/pages/RecentPage";
import { ReviewsPage } from "@/pages/ReviewsPage";
import { RecyclePage } from "@/pages/RecyclePage";
import { UserManagementPage } from "@/pages/UserManagementPage";
import { ActivityLogsPage } from "@/pages/ActivityLogsPage";
import { AnalyticsPage } from "@/pages/AnalyticsPage";
import { SettingsPage } from "@/pages/SettingsPage";
import type { UserRole } from "@/types";

function DashboardShell({ children, role }: { children: React.ReactNode; role: UserRole }) {
  const { collapsed, toggle } = useSidebar(false);
  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Sidebar collapsed={collapsed} onToggle={toggle} role={role} />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          onMenu={() => toggle()}
          userName="A. Perera"
          userRole={role === "admin" ? "Admin" : "User"}
        />
        <main className="flex-1 overflow-y-auto px-4 py-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}

function AppRoutes() {
  const role: UserRole = "admin"; // Preview role — Phase 04 enforces via RLS
  return (
    <DashboardShell role={role}>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/files" element={<FileGridPage />} />
        <Route path="/folders" element={<FolderPage />} />
        <Route path="/recent" element={<RecentPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/recycle" element={<RecyclePage />} />
        <Route path="/users" element={<UserManagementPage />} />
        <Route path="/activity" element={<ActivityLogsPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </DashboardShell>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AppRoutes />
      </ToastProvider>
    </ThemeProvider>
  );
}
