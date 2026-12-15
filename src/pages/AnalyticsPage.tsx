import { BarChart3 } from "lucide-react";
import { EmptyState } from "@/components/ui";
import { previewStorage } from "@/services/previewData";
import { Breadcrumb } from "@/components/layout";
import { StorageChart } from "@/components/dashboard";

export function AnalyticsPage() {
  return (
    <div className="space-y-4">
      <div>
        <Breadcrumb items={[{ label: "Storage Analytics" }]} />
        <h1 className="text-2xl font-bold tracking-tight">Storage Analytics</h1>
      </div>
      <StorageChart
        slices={previewStorage.slices}
        used={previewStorage.usedBytes}
        total={previewStorage.totalBytes}
      />
      <EmptyState
        title="Analytics dashboard (Phase 10)"
        message="Usage trends, top users, and growth reports — coming in Phase 10."
        icon={<BarChart3 size={24} aria-hidden />}
      />
    </div>
  );
}
