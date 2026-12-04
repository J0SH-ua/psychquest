"use client";

import React, { useState, useTransition } from "react";
import Link from "next/link";
import { updatePassword } from "@/actions/auth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { toast } from "@/components/ui/Toaster";
import { updatePasswordSchema } from "@/lib/validation/schemas";

export function ResetPasswordForm() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFieldErrors({});
    setFormError(null);

    const parsed = updatePasswordSchema.safeParse({ password });
    const nextErrors: Record<string, string> = {};
    if (!parsed.success) {
      nextErrors.password =
        parsed.error.issues[0]?.message ?? "Enter a valid password.";
    }
    if (password !== confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }
    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }
    if (!parsed.success) return;

    startTransition(async () => {
      const res = await updatePassword(parsed.data);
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
          Choose a new password
        </h2>
        <p className="mt-1 text-sm text-[#606F49]">
          Enter a new password with at least 8 characters, including a letter and
          a number.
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
            htmlFor="reset-password"
            className="block text-sm font-semibold text-[#0F2E12]"
          >
            New Password
          </label>
          <div className="relative">
            <Input
              id="reset-password"
              name="password"
              type={showPassword ? "text" : "password"}
              maxLength={72}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              autoComplete="new-password"
              disabled={isPending}
              hasError={Boolean(fieldErrors.password)}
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
            <p className="text-xs font-medium text-red-700">
              {fieldErrors.password}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="reset-confirm-password"
            className="block text-sm font-semibold text-[#0F2E12]"
          >
            Confirm New Password
          </label>
          <Input
            id="reset-confirm-password"
            name="confirmPassword"
            type={showPassword ? "text" : "password"}
            maxLength={72}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-enter your new password"
            autoComplete="new-password"
            disabled={isPending}
            hasError={Boolean(fieldErrors.confirmPassword)}
          />
          {fieldErrors.confirmPassword && (
            <p className="text-xs font-medium text-red-700">
              {fieldErrors.confirmPassword}
            </p>
          )}
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={isPending}
          aria-busy={isPending}
          className="w-full"
        >
          {isPending ? "Updating password..." : "Update Password"}
        </Button>
      </form>

      <div className="border-t border-[#EEF3E9] pt-4 text-center text-sm">
        <Link
          href="/forgot-password"
          className="font-bold text-[#245A1F] hover:text-[#3F7A2E] hover:underline"
        >
          Need a fresh recovery link?
        </Link>
      </div>
    </div>
  );
}
