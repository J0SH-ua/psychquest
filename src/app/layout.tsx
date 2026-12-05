import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { GlobalNavigationFeedback } from "@/components/ui/NavigationFeedback";
import { Toaster } from "@/components/ui/Toaster";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0F2E12",
};

export const metadata: Metadata = {
  title: {
    default: "PsychQuest · College of Arts & Sciences",
    template: "%s · PsychQuest",
  },
  description:
    "Mobile-first academic psychology study portal with interactive modules, Leitner spaced-repetition flashcards, weak-spot practice, and weekly timed challenges.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "PsychQuest",
  },
  icons: {
    icon: [
      { url: "/psychquest-logo.svg", type: "image/svg+xml" },
      { url: "/psychquest-logo.png", type: "image/png" },
    ],
    apple: "/psychquest-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="w-full max-w-full overflow-x-clip"
    >
      <body className="min-h-dvh w-full max-w-full overflow-x-clip bg-[#F3F6F0] text-[#0F2E12] transition-colors duration-200 antialiased selection:bg-[#A9C78B] selection:text-[#0F2E12]">
        <ThemeProvider>
          <GlobalNavigationFeedback />
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
