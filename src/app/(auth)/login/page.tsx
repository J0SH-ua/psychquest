import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { LoginForm } from "@/components/auth/LoginForm";
import { CompactStatusSkeleton } from "@/components/ui/AnimatedSkeleton";
import { IS_SUPABASE_CONFIGURED } from "@/lib/env";
import { safeNextPath } from "@/lib/security/redirect";

export const metadata: Metadata = {
  title: "Sign In",
};

async function LoginContent({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const params = await searchParams;
  const nextPath = params.next ? safeNextPath(params.next) : undefined;
  const urlError = typeof params.error === "string" ? params.error : null;

  return (
    <AuthShell
      activeTab="login"
      heading="Sign In to PsychQuest"
      subheading="Access your psychology modules, flashcards, and weekly challenges"
      nextPath={nextPath}
    >
      <LoginForm
        nextPath={nextPath}
        urlError={urlError}
        isSupabaseConfigured={IS_SUPABASE_CONFIGURED}
      />
    </AuthShell>
  );
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <AuthShell
          activeTab="login"
          heading="Sign In to PsychQuest"
          subheading="Access your psychology modules, flashcards, and weekly challenges"
        >
          <CompactStatusSkeleton label="Preparing Sign In" compact />
        </AuthShell>
      }
    >
      <LoginContent searchParams={searchParams} />
    </Suspense>
  );
}
