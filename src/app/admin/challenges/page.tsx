import { InDevelopment } from "@/components/layout/InDevelopment";

export default function AdminChallengesPage() {
  return (
    <InDevelopment
      compact
      sectionLabel="Admin Console"
      pageTitle="Timed Challenges Management"
      routeBadge="/admin/challenges"
    />
  );
}
