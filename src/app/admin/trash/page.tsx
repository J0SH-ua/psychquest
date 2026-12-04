import { InDevelopment } from "@/components/layout/InDevelopment";

export default function AdminTrashPage() {
  return (
    <InDevelopment
      compact
      sectionLabel="Admin Console"
      pageTitle="Soft-Deleted Modules Trash"
      routeBadge="/admin/trash"
    />
  );
}
