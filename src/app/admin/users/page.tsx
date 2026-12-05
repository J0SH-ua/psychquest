import { Suspense } from "react";
import type { Metadata } from "next";
import { AdminUsersClient } from "@/components/admin/AdminManagementClients";
import { loadAdminUsersData } from "@/lib/data/admin-loader";

export const metadata: Metadata = {
  title: "Accounts & Roles",
};

async function UsersAdminContent() {
  const data = await loadAdminUsersData();
  return (
    <AdminUsersClient
      isPreviewMode={data.isPreviewMode}
      currentUserId={data.currentUserId}
      users={data.users}
    />
  );
}

export default function AdminUsersPage() {
  return (
    <Suspense fallback={<div className="h-72 animate-pulse rounded-3xl bg-white" />}>
      <UsersAdminContent />
    </Suspense>
  );
}
