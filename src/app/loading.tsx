import { CompactStatusSkeleton } from "@/components/ui/AnimatedSkeleton";
import { RouteSkeletonGate } from "@/components/ui/NavigationFeedback";

export default function RootLoading() {
  return (
    <RouteSkeletonGate>
      <div className="min-h-dvh bg-[#F3F6F0]">
        <CompactStatusSkeleton
          fullScreen
          label="Preparing workspace"
          sublabel="Loading your psychology modules and study progress"
        />
      </div>
    </RouteSkeletonGate>
  );
}
