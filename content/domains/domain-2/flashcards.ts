import type { Flashcard } from "@/lib/types";

export const domain2Flashcards: Flashcard[] = [
  {
    id: "d2-fc-1",
    domain: 2,
    front: "What is a hallucination?",
    back: "A confident-sounding output that is false, unsupported, or fabricated — e.g., invented citations, statistics, quotes, or URLs.",
  },
  {
    id: "d2-fc-2",
    domain: 2,
    front: "Is a confident tone evidence of accuracy?",
    back: "No. Confidence in phrasing is unrelated to correctness. Never treat tone or self-rated confidence as proof.",
  },
  {
    id: "d2-fc-3",
    domain: 2,
    front: "What are the two core first-pass quality dimensions?",
    back: "Accuracy (is it correct?) and completeness (does it cover everything required?).",
  },
  {
    id: "d2-fc-4",
    domain: 2,
    front: "How do you fact-check an output?",
    back: "Compare each claim against an independent, authoritative source — not by re-asking the model in the same conversation.",
  },
  {
    id: "d2-fc-5",
    domain: 2,
    front: "Common hallucination red flags?",
    back: "Overly specific citations/section numbers, exact statistics with vague or unfindable sources, named studies you can't locate, and confident answers on niche topics.",
  },
  {
    id: "d2-fc-6",
    domain: 2,
    front: "When is human review mandatory?",
    back: "For high-stakes, irreversible, regulated, legally binding, or externally published outputs — and anything outside your expertise.",
  },
  {
    id: "d2-fc-7",
    domain: 2,
    front: "What is an inconsistency (vs. a hallucination)?",
    back: "An internal contradiction within the output (e.g., 'revenue rose' and 'revenue fell'). Reconcile against source data before use.",
  },
  {
    id: "d2-fc-8",
    domain: 2,
    front: "What is bias in an output?",
    back: "Systematic, job-irrelevant skew that unfairly favors or disfavors a group or viewpoint. Evaluators must spot and correct it.",
  },
  {
    id: "d2-fc-9",
    domain: 2,
    front: "How do you adapt one output for two audiences?",
    back: "Change tone, depth, and framing per audience (e.g., concise for execs, detailed for staff) while keeping the underlying facts identical.",
  },
  {
    id: "d2-fc-10",
    domain: 2,
    front: "When should you use an artifact vs. an inline reply?",
    back: "Artifact = substantial, reusable, editable content (docs, code, tables). Inline = short, conversational answers.",
  },
  {
    id: "d2-fc-11",
    domain: 2,
    front: "Best output format for feeding another system?",
    back: "Structured data (tables or JSON with defined fields) — it is machine-parseable and integrates cleanly downstream.",
  },
  {
    id: "d2-fc-12",
    domain: 2,
    front: "How do you compare two drafts objectively?",
    back: "Score both against explicit criteria — accuracy, completeness, audience fit, and format — not superficial signals like length or order.",
  },
  {
    id: "d2-fc-13",
    domain: 2,
    front: "Why not re-ask the same question in the same chat to verify?",
    back: "The model may repeat the same error and the shared context can reinforce it. Use an independent source instead.",
  },
  {
    id: "d2-fc-14",
    domain: 2,
    front: "What does 'curate information' mean here?",
    back: "Organize, prioritize, and select what to include (and in what format) so the output is accurate, relevant, and useful for the audience.",
  },
  {
    id: "d2-fc-15",
    domain: 2,
    front: "Domain 2 exam weight?",
    back: "Output Evaluation and Validation = 21% — the largest single domain on the CCAO-F exam.",
  },
];
