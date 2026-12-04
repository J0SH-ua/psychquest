"use client";

import React, { useState, useTransition } from "react";
import Link from "next/link";
import { requestPasswordReset } from "@/actions/auth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { toast } from "@/components/ui/Toaster";
import { emailOnlySchema } from "@/lib/validation/schemas";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFieldError(null);
    setFormError(null);

    const parsed = emailOnlySchema.safeParse({ email });
    if (!parsed.success) {
      setFieldError(parsed.error.issues[0]?.message ?? "Enter a valid email address.");
      return;
    }

    startTransition(async () => {
      const res = await requestPasswordReset(parsed.data);
      if (res.ok) {
        setSent(true);
        toast.success("If that email is registered, a reset link is on its way.");
      } else {
        setFormError(res.message);
        toast.error(res.message);
      }
    });
  };

  if (sent) {
    return (
      <div className="space-y-5 py-2 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#b3cf99] bg-[#ddead1] text-[#245A1F]">
          ✓
        </div>
        <div className="space-y-2">
          <h2 className="font-serif text-2xl font-bold text-[#0F2E12]">
            Check your inbox
          </h2>
          <p className="mx-auto max-w-md text-sm leading-relaxed text-[#4b6043]">
            If an account exists for{" "}
            <strong className="font-semibold text-[#0F2E12]">{email}</strong>, we
            sent a password recovery link valid for 15 minutes.
          </p>
        </div>
        <div className="pt-2">
          <Link
            href="/login"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#245A1F] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#3F7A2E]"
          >
            ← Back to Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-serif text-2xl font-bold text-[#0F2E12]">
          Reset your password
        </h2>
        <p className="mt-1 text-sm text-[#606F49]">
          Enter your registered email address and we&apos;ll send you a secure
          recovery link.
        </p>
      </div>

      {formError && (
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
        >
          {formError}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="space-y-1.5">
          <label
            htmlFor="forgot-email"
            className="block text-sm font-semibold text-[#0F2E12]"
          >
            Email Address
          </label>
          <Input
            id="forgot-email"
            name="email"
            type="email"
            inputMode="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldError) setFieldError(null);
            }}
            placeholder="student@university.edu"
            autoComplete="email"
            autoCapitalize="none"
            disabled={isPending}
            hasError={Boolean(fieldError)}
          />
          {fieldError && (
            <p className="text-xs font-medium text-red-700">{fieldError}</p>
          )}
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={isPending}
          aria-busy={isPending}
          className="w-full"
        >
          {isPending ? "Sending link..." : "Send Recovery Link"}
        </Button>
      </form>

      <div className="border-t border-[#EEF3E9] pt-4 text-center text-sm">
        <Link
          href="/login"
          className="font-bold text-[#245A1F] hover:text-[#3F7A2E] hover:underline"
        >
          ← Return to Sign In
        </Link>
      </div>
    </div>
  );
}
