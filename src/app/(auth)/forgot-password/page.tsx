import { InDevelopment } from "@/components/layout/InDevelopment";

const authRoutes = [
  { label: "Sign In", href: "/login" },
  { label: "Create Account", href: "/signup" },
  { label: "Forgot Password", href: "/forgot-password", active: true },
  { label: "Reset Password", href: "/reset-password" },
];

export default function ForgotPasswordPage() {
  return (
    <InDevelopment
      sectionLabel="Authentication"
      pageTitle="Forgot Password"
      routeBadge="/forgot-password"
      subRoutes={authRoutes}
    />
  );
}
