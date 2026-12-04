import { InDevelopment } from "@/components/layout/InDevelopment";

const authRoutes = [
  { label: "Sign In", href: "/login" },
  { label: "Create Account", href: "/signup", active: true },
  { label: "Forgot Password", href: "/forgot-password" },
  { label: "Reset Password", href: "/reset-password" },
];

export default function SignupPage() {
  return (
    <InDevelopment
      sectionLabel="Authentication"
      pageTitle="Create Account"
      routeBadge="/signup"
      subRoutes={authRoutes}
    />
  );
}
