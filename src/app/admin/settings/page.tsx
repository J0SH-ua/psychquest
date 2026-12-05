import { Suspense } from "react";
import type { Metadata } from "next";
import { AdminSettingsClient } from "@/components/admin/AdminManagementClients";
import { loadAdminSettingsAndAuditData } from "@/lib/data/admin-loader";

export const metadata: Metadata = {
  title: "Platform Settings",
};

async function SettingsAdminContent() {
  const data = await loadAdminSettingsAndAuditData();
  return (
    <AdminSettingsClient
      isPreviewMode={data.isPreviewMode}
      settings={data.settings}
    />
  );
}

export default function AdminSettingsPage() {
  return (
    <Suspense fallback={<div className="h-64 animate-pulse rounded-3xl bg-white" />}>
      <SettingsAdminContent />
    </Suspense>
  );
}
