import { InDevelopment } from "@/components/layout/InDevelopment";

const authRoutes = [
  { label: "Sign In", href: "/login" },
  { label: "Create Account", href: "/signup" },
  { label: "Forgot Password", href: "/forgot-password" },
  { label: "Reset Password", href: "/reset-password", active: true },
];

export default function ResetPasswordPage() {
  return (
    <InDevelopment
      sectionLabel="Authentication"
      pageTitle="Reset Password"
      routeBadge="/reset-password"
      subRoutes={authRoutes}
    />
  );
}
