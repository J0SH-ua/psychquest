import { InDevelopment } from "@/components/layout/InDevelopment";

export default function AdminUsersPage() {
  return (
    <InDevelopment
      compact
      sectionLabel="Admin Console"
      pageTitle="Student & Admin Users"
      routeBadge="/admin/users"
    />
  );
}
