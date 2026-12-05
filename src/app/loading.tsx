import { CompactStatusSkeleton } from "@/components/ui/AnimatedSkeleton";

export default function RootLoading() {
  return (
    <div className="min-h-dvh bg-[#F3F6F0]">
      <CompactStatusSkeleton
        fullScreen
        label="Preparing workspace"
        sublabel="Loading your psychology modules and study progress"
      />
    </div>
  );
}
