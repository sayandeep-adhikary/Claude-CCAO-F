"use client";

import * as React from "react";

export type QuizResult = {
  id: string;
  title: string;
  score: number;
  total: number;
  takenAt: number;
};

export type ProgressState = {
  completedLessons: string[];
  bookmarks: string[];
  quizResults: QuizResult[];
  flashcardsKnown: string[];
};

const DEFAULT_STATE: ProgressState = {
  completedLessons: [],
  bookmarks: [],
  quizResults: [],
  flashcardsKnown: [],
};

const STORAGE_KEY = "ccao-f-progress-v1";

type ProgressContextValue = {
  state: ProgressState;
  hydrated: boolean;
  toggleLesson: (id: string) => void;
  isLessonComplete: (id: string) => boolean;
  toggleBookmark: (id: string) => void;
  isBookmarked: (id: string) => boolean;
  recordQuiz: (result: QuizResult) => void;
  toggleFlashcardKnown: (id: string) => void;
  isFlashcardKnown: (id: string) => boolean;
  reset: () => void;
};

const ProgressContext = React.createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<ProgressState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setState({ ...DEFAULT_STATE, ...JSON.parse(raw) });
      }
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  React.useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }, [state, hydrated]);

  const value = React.useMemo<ProgressContextValue>(() => {
    const toggleIn = (list: string[], id: string) =>
      list.includes(id) ? list.filter((x) => x !== id) : [...list, id];

    return {
      state,
      hydrated,
      toggleLesson: (id) =>
        setState((s) => ({ ...s, completedLessons: toggleIn(s.completedLessons, id) })),
      isLessonComplete: (id) => state.completedLessons.includes(id),
      toggleBookmark: (id) =>
        setState((s) => ({ ...s, bookmarks: toggleIn(s.bookmarks, id) })),
      isBookmarked: (id) => state.bookmarks.includes(id),
      recordQuiz: (result) =>
        setState((s) => ({
          ...s,
          quizResults: [result, ...s.quizResults].slice(0, 100),
        })),
      toggleFlashcardKnown: (id) =>
        setState((s) => ({
          ...s,
          flashcardsKnown: toggleIn(s.flashcardsKnown, id),
        })),
      isFlashcardKnown: (id) => state.flashcardsKnown.includes(id),
      reset: () => setState(DEFAULT_STATE),
    };
  }, [state, hydrated]);

  return (
    <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = React.useContext(ProgressContext);
  if (!ctx) {
    throw new Error("useProgress must be used within a ProgressProvider");
  }
  return ctx;
}
