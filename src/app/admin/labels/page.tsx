import { InDevelopment } from "@/components/layout/InDevelopment";

export default function AdminLabelsPage() {
  return (
    <InDevelopment
      compact
      sectionLabel="Admin Console"
      pageTitle="Categories, Subjects & Tags"
      routeBadge="/admin/labels"
    />
  );
}
