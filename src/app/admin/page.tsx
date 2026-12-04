import { InDevelopment } from "@/components/layout/InDevelopment";

export default function AdminOverviewPage() {
  return (
    <InDevelopment
      compact
      sectionLabel="Admin Console"
      pageTitle="Admin Overview"
      routeBadge="/admin"
    />
  );
}
