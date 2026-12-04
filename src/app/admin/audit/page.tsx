import { InDevelopment } from "@/components/layout/InDevelopment";

export default function AdminAuditPage() {
  return (
    <InDevelopment
      compact
      sectionLabel="Admin Console"
      pageTitle="Security Audit Log"
      routeBadge="/admin/audit"
    />
  );
}
