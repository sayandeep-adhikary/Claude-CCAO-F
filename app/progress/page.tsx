"use client";

import Link from "next/link";
import { Trash2 } from "lucide-react";

import { DOMAINS } from "@/lib/nav";
import { useProgress } from "@/components/progress-provider";
import { ProgressDashboard } from "@/components/progress-dashboard";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProgressPage() {
  const { state, reset, hydrated } = useProgress();

  const bookmarkedDomains = DOMAINS.filter((d) => state.bookmarks.includes(d.id));

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 md:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Progress Tracker" }]} />
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Progress Tracker</h1>
        {hydrated && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              if (confirm("Reset all local progress? This cannot be undone.")) reset();
            }}
          >
            <Trash2 className="h-4 w-4" /> Reset
          </Button>
        )}
      </div>
      <p className="mt-2 text-muted-foreground">
        All progress is stored locally in your browser — nothing is uploaded.
      </p>

      <div className="mt-6">
        <ProgressDashboard />
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-lg">Bookmarks</CardTitle>
        </CardHeader>
        <CardContent>
          {bookmarkedDomains.length > 0 ? (
            <ul className="space-y-2 text-sm">
              {bookmarkedDomains.map((d) => (
                <li key={d.id}>
                  <Link
                    href={`/domains/${d.slug}`}
                    className="text-primary hover:underline"
                  >
                    Domain {d.number}: {d.title}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">
              No bookmarks yet. Use the bookmark button on any domain page.
            </p>
          )}
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-lg">Full quiz history</CardTitle>
        </CardHeader>
        <CardContent>
          {hydrated && state.quizResults.length > 0 ? (
            <ul className="divide-y text-sm">
              {state.quizResults.map((r, i) => (
                <li key={i} className="flex items-center justify-between py-2">
                  <span className="text-muted-foreground">
                    {r.title}
                    <span className="ml-2 text-xs">
                      {new Date(r.takenAt).toLocaleDateString()}
                    </span>
                  </span>
                  <span className="font-medium">
                    {r.score}/{r.total} ({Math.round((r.score / r.total) * 100)}%)
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">
              Take a knowledge check or mock exam to see your history here.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
