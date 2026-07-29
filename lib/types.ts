import type { ComponentType } from "react";

export type QuestionType =
  | "mcq"
  | "multi"
  | "truefalse"
  | "scenario"
  | "fill";

export type Question = {
  id: string;
  type: QuestionType;
  prompt: string;
  options: string[];
  /** indices of correct options */
  answer: number[];
  explanation: string;
  domain?: number;
};

export type Flashcard = {
  id: string;
  front: string;
  back: string;
  domain: number;
};

export type Lab = {
  id: string;
  title: string;
  objective: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedTime: string;
  prerequisites: string[];
  steps: string[];
  expectedOutput: string;
  solution: string;
};

export type DomainMeta = {
  id: string;
  slug: string;
  number: number;
  title: string;
  weight: number;
  summary: string;
  objectives: string[];
  readingTime: string;
};

export type DomainModule = {
  meta: DomainMeta;
  Content: ComponentType;
  quiz: Question[];
  flashcards: Flashcard[];
  labs: Lab[];
  revisionNotes: string[];
};

export type GlossaryTerm = {
  term: string;
  definition: string;
  domain?: number;
};

export type MockExam = {
  id: string;
  title: string;
  description: string;
  durationMinutes: number;
  questions: Question[];
};
