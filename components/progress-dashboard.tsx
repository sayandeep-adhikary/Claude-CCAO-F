"use client";

import * as React from "react";
import Link from "next/link";
import { Award, BookOpenCheck, Bookmark, Trophy } from "lucide-react";

import { DOMAINS } from "@/lib/nav";
import { useProgress } from "@/components/progress-provider";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";

export function ProgressDashboard() {
  const { state, hydrated } = useProgress();

  const totalDomains = DOMAINS.length;
  const completed = state.completedLessons.filter((id) =>
    DOMAINS.some((d) => d.id === id)
  ).length;
  const pct = Math.round((completed / totalDomains) * 100);
  const bestQuiz =
    state.quizResults.length > 0
      ? Math.max(
          ...state.quizResults.map((r) => Math.round((r.score / r.total) * 100))
        )
      : 0;

  const stats = [
    {
      label: "Domains completed",
      value: hydrated ? `${completed}/${totalDomains}` : "—",
      icon: BookOpenCheck,
    },
    {
      label: "Best quiz score",
      value: hydrated ? `${bestQuiz}%` : "—",
      icon: Trophy,
    },
    {
      label: "Quizzes taken",
      value: hydrated ? String(state.quizResults.length) : "—",
      icon: Award,
    },
    {
      label: "Bookmarks",
      value: hydrated ? String(state.bookmarks.length) : "—",
      icon: Bookmark,
    },
  ];

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="p-5">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium">Overall course progress</span>
            <span className="text-muted-foreground">{hydrated ? `${pct}%` : "—"}</span>
          </div>
          <Progress value={hydrated ? pct : 0} />
        </CardContent>
      </Card>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="flex flex-col gap-1 p-4">
              <s.icon className="h-4 w-4 text-primary" />
              <span className="text-2xl font-bold">{s.value}</span>
              <span className="text-xs text-muted-foreground">{s.label}</span>
            </CardContent>
          </Card>
        ))}
      </div>
      {hydrated && state.quizResults.length > 0 && (
        <Card>
          <CardContent className="p-5">
            <p className="mb-3 text-sm font-semibold">Recent quiz history</p>
            <ul className="space-y-2 text-sm">
              {state.quizResults.slice(0, 5).map((r, i) => (
                <li key={i} className="flex items-center justify-between">
                  <span className="text-muted-foreground">{r.title}</span>
                  <span className="font-medium">
                    {r.score}/{r.total}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href="/progress"
              className="mt-3 inline-block text-sm text-primary hover:underline"
            >
              View full progress →
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
