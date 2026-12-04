import { InDevelopment } from "@/components/layout/InDevelopment";

export default function AdminModulesPage() {
  return (
    <InDevelopment
      compact
      sectionLabel="Admin Console"
      pageTitle="Modules Directory"
      routeBadge="/admin/modules"
      subRoutes={[
        { label: "All Modules", href: "/admin/modules", active: true },
        { label: "New Module", href: "/admin/modules/new" },
        { label: "Sample Editor", href: "/admin/modules/sample-module/edit" },
      ]}
    />
  );
}
