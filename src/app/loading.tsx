import { PsychQuestLogoLoader } from "@/components/ui/PsychQuestLogo";

export default function RootLoading() {
  return (
    <div className="min-h-dvh bg-[#F3F6F0]">
      <PsychQuestLogoLoader
        fullScreen
        label="Loading PsychQuest"
        sublabel="Preparing your psychology modules and study progress"
      />
    </div>
  );
}
