import { Suspense } from "react";
import { AppNav } from "@/components/layout/AppNav";
import { Footer } from "@/components/layout/Footer";
import { InDevelopment } from "@/components/layout/InDevelopment";
import { PageShell } from "@/components/layout/PageShell";
import { requireViewer } from "@/lib/data/dashboard";

async function OnboardingBody() {
  const viewer = await requireViewer("/onboarding");
  return (
    <div className="flex min-h-screen flex-col">
      <AppNav
        profile={viewer.profile}
        dueFlashcardsCount={viewer.dueFlashcardsCount}
        isPreviewMode={viewer.isPreviewMode}
      />
      <PageShell className="flex-1">
        <InDevelopment
          sectionLabel="Student Setup"
          pageTitle="Student Onboarding"
          routeBadge="/onboarding"
          subRoutes={[
            { label: "Onboarding", href: "/onboarding", active: true },
            { label: "Account Profile", href: "/account" },
            { label: "Dashboard", href: "/" },
          ]}
        />
      </PageShell>
      <Footer />
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F4F7F1] dark:bg-[#0B1F0D]" />}>
      <OnboardingBody />
    </Suspense>
  );
}
