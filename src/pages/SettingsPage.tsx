import { useState } from "react";
import { Settings, Bell, Shield } from "lucide-react";
import { Input, EmptyState } from "@/components/ui";
import { Breadcrumb } from "@/components/layout";
import { useToast } from "@/hooks/useToast";

export function SettingsPage() {
  const { push } = useToast();
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState("en");

  return (
    <div className="space-y-4">
      <div>
        <Breadcrumb items={[{ label: "Settings" }]} />
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-3 flex items-center gap-2 text-base font-semibold">
            <Shield size={18} /> Account
          </h2>
          <div className="space-y-3">
            <Input label="Display name" defaultValue="A. Perera" />
            <Input label="Email" defaultValue="admin@cloudvault.app" type="email" />
          </div>
        </section>
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-3 flex items-center gap-2 text-base font-semibold">
            <Bell size={18} /> Preferences
          </h2>
          <div className="space-y-3">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={notifications}
                onChange={(e) => {
                  setNotifications(e.target.checked);
                  push("success", "Preferences saved (preview)");
                }}
                className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
              />
              <span className="text-sm">Email notifications</span>
            </label>
            <div>
              <label htmlFor="lang" className="text-sm font-medium">
                Language
              </label>
              <select
                id="lang"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900"
              >
                <option value="en">English</option>
                <option value="si">Sinhala</option>
                <option value="ta">Tamil</option>
              </select>
            </div>
          </div>
        </section>
      </div>
      <EmptyState
        title="Advanced settings (Phase 11)"
        message="Roles, quotas, and integrations — coming in Phase 11."
        icon={<Settings size={24} aria-hidden />}
      />
    </div>
  );
}
