import { InDevelopment } from "@/components/layout/InDevelopment";

export default function AdminSettingsPage() {
  return (
    <InDevelopment
      compact
      sectionLabel="Admin Console"
      pageTitle="Application Settings"
      routeBadge="/admin/settings"
    />
  );
}
