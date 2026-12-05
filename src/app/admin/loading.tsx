import { PsychQuestLogoLoader } from "@/components/ui/PsychQuestLogo";

export default function AdminRouteLoading() {
  return (
    <PsychQuestLogoLoader
      label="Loading Admin Workspace"
      sublabel="Fetching modules and curriculum tools"
    />
  );
}
