import { PsychQuestLogoLoader } from "@/components/ui/PsychQuestLogo";

export default function AppRouteLoading() {
  return (
    <PsychQuestLogoLoader
      fullScreen
      label="Loading study space"
      sublabel="Syncing modules, flashcards, and progress"
    />
  );
}
