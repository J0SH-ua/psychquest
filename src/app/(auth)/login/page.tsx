import { InDevelopment } from "@/components/layout/InDevelopment";

const authRoutes = [
  { label: "Sign In", href: "/login", active: true },
  { label: "Create Account", href: "/signup" },
  { label: "Forgot Password", href: "/forgot-password" },
  { label: "Reset Password", href: "/reset-password" },
];

export default function LoginPage() {
  return (
    <InDevelopment
      sectionLabel="Authentication"
      pageTitle="Sign In"
      routeBadge="/login"
      subRoutes={authRoutes}
    />
  );
}
