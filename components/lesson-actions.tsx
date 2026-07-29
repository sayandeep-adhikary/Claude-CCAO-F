"use client";

import * as React from "react";
import { Bookmark, BookmarkCheck, CheckCircle2, Circle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useProgress } from "@/components/progress-provider";

export function LessonActions({ id }: { id: string }) {
  const { isLessonComplete, toggleLesson, isBookmarked, toggleBookmark, hydrated } =
    useProgress();

  const done = hydrated && isLessonComplete(id);
  const marked = hydrated && isBookmarked(id);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        variant={done ? "secondary" : "default"}
        size="sm"
        onClick={() => toggleLesson(id)}
      >
        {done ? (
          <>
            <CheckCircle2 className="h-4 w-4" /> Completed
          </>
        ) : (
          <>
            <Circle className="h-4 w-4" /> Mark as complete
          </>
        )}
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => toggleBookmark(id)}
        aria-label="Bookmark"
      >
        {marked ? (
          <>
            <BookmarkCheck className="h-4 w-4" /> Bookmarked
          </>
        ) : (
          <>
            <Bookmark className="h-4 w-4" /> Bookmark
          </>
        )}
      </Button>
    </div>
  );
}
