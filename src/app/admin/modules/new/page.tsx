import { InDevelopment } from "@/components/layout/InDevelopment";

export default function AdminNewModulePage() {
  return (
    <InDevelopment
      compact
      sectionLabel="Admin Console"
      pageTitle="New Module & Import from Word"
      routeBadge="/admin/modules/new"
      subRoutes={[
        { label: "All Modules", href: "/admin/modules" },
        { label: "New Module", href: "/admin/modules/new", active: true },
        { label: "Sample Editor", href: "/admin/modules/sample-module/edit" },
      ]}
    />
  );
}
