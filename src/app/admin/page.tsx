import { Suspense } from "react";
import type { Metadata } from "next";
import { AdminModulesClient } from "@/components/admin/AdminModulesClient";
import { loadAdminWorkspaceData } from "@/lib/data/admin-loader";

export const metadata: Metadata = {
  title: "Admin Workspace",
};

async function AdminRootContent() {
  const data = await loadAdminWorkspaceData();
  return <AdminModulesClient data={data} showOverviewStats />;
}

export default function AdminPage() {
  return (
    <Suspense fallback={<div className="h-72 animate-pulse rounded-3xl bg-white" />}>
      <AdminRootContent />
    </Suspense>
  );
}
