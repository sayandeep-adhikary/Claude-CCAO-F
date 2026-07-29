import type { Flashcard, Lab, Question } from "@/lib/types";
import { getAllReadyModules } from "@/lib/content/registry";
import { DOMAINS } from "@/lib/nav";

export function getAllQuestions(): Question[] {
  return getAllReadyModules().flatMap((m) => m.quiz);
}

export function getAllFlashcards(): Flashcard[] {
  return getAllReadyModules().flatMap((m) => m.flashcards);
}

export function getAllLabs(): (Lab & { domainNumber: number })[] {
  return getAllReadyModules().flatMap((m) =>
    m.labs.map((l) => ({ ...l, domainNumber: m.meta.number }))
  );
}

export function domainTitle(n: number): string {
  return DOMAINS.find((d) => d.number === n)?.title ?? `Domain ${n}`;
}
