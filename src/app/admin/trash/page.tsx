import { Suspense } from "react";
import type { Metadata } from "next";
import { AdminTrashClient } from "@/components/admin/AdminManagementClients";
import { loadAdminTrashData } from "@/lib/data/admin-loader";

export const metadata: Metadata = {
  title: "Trash & Recovery",
};

async function TrashAdminContent() {
  const data = await loadAdminTrashData();
  return (
    <AdminTrashClient
      isPreviewMode={data.isPreviewMode}
      modules={data.modules}
      sections={data.sections}
    />
  );
}

export default function AdminTrashPage() {
  return (
    <Suspense fallback={<div className="h-64 animate-pulse rounded-3xl bg-white" />}>
      <TrashAdminContent />
    </Suspense>
  );
}
