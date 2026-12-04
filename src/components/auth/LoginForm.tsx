"use client";

import React, { useState, useTransition } from "react";
import Link from "next/link";
import { signIn } from "@/actions/auth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { toast } from "@/components/ui/Toaster";
import { signInSchema } from "@/lib/validation/schemas";

function callbackErrorMessage(code?: string | null): string | null {
  if (!code) return null;
  if (code === "link") {
    return "That verification or password reset link is invalid or has expired. Please sign in or request a new link.";
  }
  if (code === "inactive") {
    return "Your account has been deactivated. Contact an administrator.";
  }
  return "Please sign in to continue.";
}

export function LoginForm({
  nextPath,
  urlError,
  isSupabaseConfigured,
}: {
  nextPath?: string;
  urlError?: string | null;
  isSupabaseConfigured: boolean;
}) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(() =>
    callbackErrorMessage(urlError),
  );
  const [isPending, startTransition] = useTransition();

  const signupHref = nextPath
    ? `/signup?next=${encodeURIComponent(nextPath)}`
    : "/signup";

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const payload = {
      identifier,
      password,
      ...(nextPath ? { next: nextPath } : {}),
    };

    const parsed = signInSchema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path.join(".") || "_";
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      return;
    }

    startTransition(async () => {
      const res = await signIn(parsed.data);
      if (!res.ok) {
        if (res.fieldErrors) setFieldErrors(res.fieldErrors);
        setFormError(res.message);
        toast.error(res.message);
      }
    });
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-serif text-2xl font-bold text-[#0F2E12]">
          Log in to your account
        </h2>
        <p className="mt-1 text-sm text-[#606F49]">
          Enter your PsychQuest username or email address and password.
        </p>
      </div>

      {!isSupabaseConfigured && (
        <div className="rounded-2xl border border-[#b3cf99] bg-[#ddead1]/65 px-4 py-3 text-xs leading-relaxed text-[#245A1F]">
          <p className="font-bold">Local Preview Environment</p>
          <p className="mt-0.5 text-[#4b6043]">
            Configure <code className="font-mono font-semibold">.env.local</code>{" "}
            with your Supabase keys to complete live session sign-in, or{" "}
            <Link href="/" className="font-bold text-[#245A1F] underline">
              open the Student Dashboard preview
            </Link>
            .
          </p>
        </div>
      )}

      {formError && (
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
        >
          {formError}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Username or Email */}
        <div className="space-y-1.5">
          <label
            htmlFor="login-identifier"
            className="block text-sm font-semibold text-[#0F2E12]"
          >
            Username or Email
          </label>
          <Input
            id="login-identifier"
            name="identifier"
            type="text"
            value={identifier}
            onChange={(e) => {
              setIdentifier(e.target.value);
              if (fieldErrors.identifier) {
                setFieldErrors((prev) => ({ ...prev, identifier: "" }));
              }
            }}
            placeholder="e.g. asantos or student@university.edu"
            autoComplete="username"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            disabled={isPending}
            hasError={Boolean(fieldErrors.identifier)}
            aria-invalid={Boolean(fieldErrors.identifier)}
            aria-describedby={
              fieldErrors.identifier ? "login-identifier-error" : undefined
            }
          />
          {fieldErrors.identifier && (
            <p
              id="login-identifier-error"
              className="text-xs font-medium text-red-700"
            >
              {fieldErrors.identifier}
            </p>
          )}
        </div>

        {/* Password + Forgot Password link */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="login-password"
              className="block text-sm font-semibold text-[#0F2E12]"
            >
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-xs font-semibold text-[#245A1F] hover:text-[#3F7A2E] hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          <div className="relative">
            <Input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (fieldErrors.password) {
                  setFieldErrors((prev) => ({ ...prev, password: "" }));
                }
              }}
              placeholder="Enter your password"
              autoComplete="current-password"
              disabled={isPending}
              hasError={Boolean(fieldErrors.password)}
              aria-invalid={Boolean(fieldErrors.password)}
              aria-describedby={
                fieldErrors.password ? "login-password-error" : undefined
              }
              className="pr-16"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 flex min-h-10 min-w-12 items-center justify-center rounded-xl px-2.5 text-xs font-semibold text-[#4b6043] hover:bg-[#ddead1]/60 hover:text-[#0F2E12] cursor-pointer"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {fieldErrors.password && (
            <p
              id="login-password-error"
              className="text-xs font-medium text-red-700"
            >
              {fieldErrors.password}
            </p>
          )}
        </div>

        <div className="pt-2">
          <Button
            type="submit"
            size="lg"
            disabled={isPending}
            aria-busy={isPending}
            className="w-full"
          >
            {isPending ? "Signing in..." : "Sign In"}
          </Button>
        </div>
      </form>

      <div className="border-t border-[#EEF3E9] pt-4 text-center text-sm text-[#4b6043]">
        Don&apos;t have a student account yet?{" "}
        <Link
          href={signupHref}
          className="font-bold text-[#245A1F] hover:text-[#3F7A2E] hover:underline"
        >
          Create an account
        </Link>
      </div>
    </div>
  );
}
