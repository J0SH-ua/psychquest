import { Suspense } from "react";
import Link from "next/link";
import { AdminSidebar } from "@/components/layout/AdminSidebar";
import { AppNav } from "@/components/layout/AppNav";
import { Footer } from "@/components/layout/Footer";
import { PageShell } from "@/components/layout/PageShell";
import { requireAdminViewer } from "@/lib/data/dashboard";

async function AdminChrome({ children }: { children: React.ReactNode }) {
  const viewer = await requireAdminViewer();
  return (
    <div className="flex min-h-screen flex-col">
      <AppNav
        profile={viewer.profile}
        dueFlashcardsCount={viewer.dueFlashcardsCount}
        isPreviewMode={viewer.isPreviewMode}
      />
      <PageShell className="flex-1">
        {/* Dark Moss Hero Header matching 4.webp */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#0F2E12] via-[#1B461B] to-[#4b6043] pb-20 pt-9 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#A9C78B]">
              <Link href="/" className="hover:underline">
                College of Arts &amp; Sciences
              </Link>
              <span>›</span>
              <span className="text-white">Admin Console</span>
            </div>
            <p className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-white">
              PsychQuest Administration
            </p>
            <p className="mt-1 text-sm text-[#CFE1B9]">
              Curriculum authoring, assessment management, and student controls
            </p>
          </div>
        </section>

        <div className="relative z-10 mx-auto -mt-12 max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            <div className="lg:sticky lg:top-22 lg:col-span-4 xl:col-span-3">
              <AdminSidebar />
            </div>
            <div className="lg:col-span-8 xl:col-span-9">{children}</div>
          </div>
        </div>
      </PageShell>
      <Footer />
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F4F7F1] dark:bg-[#0B1F0D]" />}>
      <AdminChrome>{children}</AdminChrome>
    </Suspense>
  );
}
