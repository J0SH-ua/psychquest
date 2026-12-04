import type { Metadata } from "next";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Toaster } from "@/components/ui/Toaster";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "PsychQuest · College of Arts & Sciences",
    template: "%s · PsychQuest",
  },
  description:
    "Academic psychology study portal with interactive modules, Leitner spaced-repetition flashcards, weak-spot practice, and weekly timed challenges.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased selection:bg-[#A9C78B] selection:text-[#0F2E12]">
        <ThemeProvider>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
