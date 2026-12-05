import { Suspense } from "react";
import type { Metadata } from "next";
import { AdminAuditClient } from "@/components/admin/AdminManagementClients";
import { loadAdminSettingsAndAuditData } from "@/lib/data/admin-loader";

export const metadata: Metadata = {
  title: "Audit Log",
};

async function AuditAdminContent() {
  const data = await loadAdminSettingsAndAuditData();
  return <AdminAuditClient logs={data.auditLogs} />;
}

export default function AdminAuditPage() {
  return (
    <Suspense fallback={<div className="h-64 animate-pulse rounded-3xl bg-white" />}>
      <AuditAdminContent />
    </Suspense>
  );
}
