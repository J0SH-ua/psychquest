import { AppNav } from "@/components/layout/AppNav";
import { Footer } from "@/components/layout/Footer";
import { PageShell } from "@/components/layout/PageShell";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <AppNav profile={null} dueFlashcardsCount={0} isPreviewMode={true} />
      <PageShell className="flex-1">{children}</PageShell>
      <Footer />
    </div>
  );
}
