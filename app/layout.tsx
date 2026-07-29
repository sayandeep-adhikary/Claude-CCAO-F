import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";
import { Providers } from "./providers";
import { SiteHeader } from "@/components/site-header";
import { SiteSidebar } from "@/components/site-sidebar";
import { ReadingProgress } from "@/components/reading-progress";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL("https://ccao-f-study.example.com"),
  title: {
    default: "CCAO-F Study Hub — Claude Certified Associate (Foundations)",
    template: "%s · CCAO-F Study Hub",
  },
  description:
    "A comprehensive, interactive study course for the Claude Certified Associate – Foundations (CCAO-F) certification: theory, diagrams, labs, quizzes, mock exams, flashcards, and cheat sheets.",
  keywords: [
    "Claude",
    "CCAO-F",
    "Anthropic certification",
    "Claude Certified Associate",
    "AI certification study",
  ],
  openGraph: {
    title: "CCAO-F Study Hub",
    description:
      "Everything you need to pass the Claude Certified Associate – Foundations exam.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>
          <ReadingProgress />
          <SiteHeader />
          <div className="mx-auto flex w-full max-w-screen-2xl">
            <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 overflow-y-auto border-r px-3 lg:block">
              <SiteSidebar />
            </aside>
            <main className="min-w-0 flex-1">{children}</main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
