import { Shield } from "lucide-react";
import { Avatar, Badge, EmptyState, DataTable } from "@/components/ui";
import { previewUsers } from "@/services/previewData";
import { Breadcrumb } from "@/components/layout";
import type { UserItem } from "@/types";
import { formatBytes } from "@/lib/format";

export function UserManagementPage() {
  const users = previewUsers;
  return (
    <div className="space-y-4">
      <div>
        <Breadcrumb items={[{ label: "User Management" }]} />
        <h1 className="text-2xl font-bold tracking-tight">User Management</h1>
      </div>
      <DataTable<UserItem>
        columns={[
          {
            key: "name",
            label: "Name",
            render: (u: UserItem) => (
              <div className="flex items-center gap-2">
                <Avatar name={u.name} size="sm" />
                <span className="font-medium">{u.name}</span>
              </div>
            ),
          },
          { key: "email", label: "Email" },
          {
            key: "role",
            label: "Role",
            render: (u: UserItem) => (
              <Badge tone={u.role === "admin" ? "brand" : "default"}>{u.role}</Badge>
            ),
          },
          {
            key: "status",
            label: "Status",
            render: (u: UserItem) => (
              <Badge tone={u.status === "active" ? "success" : "danger"}>{u.status}</Badge>
            ),
          },
          {
            key: "storage",
            label: "Storage",
            render: (u: UserItem) => formatBytes(u.storageUsedBytes),
          },
        ]}
        rows={users}
        rowKey={(r: UserItem) => r.id}
      />
      <EmptyState
        title="Role-based access (Phase 04)"
        message="Admin / Normal roles enforced via RLS — coming in Phase 04."
        icon={<Shield size={24} aria-hidden />}
      />
    </div>
  );
}
