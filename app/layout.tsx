import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";

import "./globals.css";
import { Providers } from "./providers";
import { AppShell } from "@/components/app-shell";
import { ReadingProgress } from "@/components/reading-progress";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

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
      <body className={`${inter.variable} ${fraunces.variable} font-sans antialiased`}>
        <Providers>
          <ReadingProgress />
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
