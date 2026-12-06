import { Suspense } from "react";
import { AccountThemeProvider } from "@/components/layout/AccountThemeProvider";
import { AppNav } from "@/components/layout/AppNav";
import { Footer } from "@/components/layout/Footer";
import { PageShell } from "@/components/layout/PageShell";
import { CompactStatusSkeleton } from "@/components/ui/AnimatedSkeleton";
import { getActiveSiteTheme, getSelectableSiteThemes } from "@/lib/data/site-theme";
import { requireViewer } from "@/lib/data/dashboard";

async function AuthedAppChrome({ children }: { children: React.ReactNode }) {
  const viewer = await requireViewer();
  const [themes, siteDefaultTheme] = await Promise.all([
    getSelectableSiteThemes(),
    getActiveSiteTheme(),
  ]);
  const initialThemeId = themes.some(
    (theme) => theme.id === viewer.profile.site_theme_id,
  )
    ? viewer.profile.site_theme_id
    : null;

  return (
    <AccountThemeProvider
      userId={viewer.profile.id}
      initialThemes={themes}
      siteDefaultTheme={siteDefaultTheme}
      initialThemeId={initialThemeId}
      isPreviewMode={viewer.isPreviewMode}
    >
      <div className="flex min-h-dvh min-w-0 w-full max-w-full flex-col overflow-x-clip">
        <AppNav
          profile={viewer.profile}
          dueFlashcardsCount={viewer.dueFlashcardsCount}
          isPreviewMode={viewer.isPreviewMode}
        />
        <PageShell className="flex-1">{children}</PageShell>
        <Footer hasMobileBottomNav />
      </div>
    </AccountThemeProvider>
  );
}

function AppChromeSkeleton() {
  return (
    <div className="flex min-h-dvh min-w-0 w-full max-w-full flex-col overflow-x-clip bg-[#F3F6F0]">
      <div className="h-14 border-b border-white/10 bg-[#0F2E12] md:h-16" />
      <CompactStatusSkeleton
        fullScreen
        label="Loading your workspace"
        sublabel="Preparing your page…"
      />
    </div>
  );
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<AppChromeSkeleton />}>
      <AuthedAppChrome>{children}</AuthedAppChrome>
    </Suspense>
  );
}
