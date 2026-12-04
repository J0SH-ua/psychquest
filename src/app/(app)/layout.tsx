import { Suspense } from "react";
import { AppNav } from "@/components/layout/AppNav";
import { Footer } from "@/components/layout/Footer";
import { PageShell } from "@/components/layout/PageShell";
import { requireViewer } from "@/lib/data/dashboard";

async function AuthedAppChrome({ children }: { children: React.ReactNode }) {
  const viewer = await requireViewer();
  return (
    <div className="flex min-h-screen flex-col">
      <AppNav
        profile={viewer.profile}
        dueFlashcardsCount={viewer.dueFlashcardsCount}
        isPreviewMode={viewer.isPreviewMode}
      />
      <PageShell className="flex-1">{children}</PageShell>
      <Footer />
    </div>
  );
}

function AppChromeSkeleton() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F4F7F1] dark:bg-[#0B1F0D]">
      <div className="h-17 border-b border-[#245A1F] bg-[#0F2E12]" />
      <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-44 animate-pulse rounded-3xl bg-[#ddead1]/80 dark:bg-[#163019]" />
      </div>
    </div>
  );
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<AppChromeSkeleton />}>{children && <AuthedAppChrome>{children}</AuthedAppChrome>}</Suspense>;
}
