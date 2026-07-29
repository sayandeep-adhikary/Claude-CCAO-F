import type { Lab } from "@/lib/types";

export const domain6Labs: Lab[] = [
  {
    id: "d6-lab-1",
    title: "Data-sensitivity triage",
    objective:
      "Practice classifying data and choosing compliant handling before any AI use.",
    difficulty: "Beginner",
    estimatedTime: "20 min",
    prerequisites: ["A sample dataset or document description"],
    steps: [
      "List the fields/contents of a dataset you might analyze (e.g., name, email, purchase amount, region).",
      "Classify each field: public, internal, or regulated/personal.",
      "Apply data minimization: mark which fields are actually needed for the task.",
      "Decide handling: keep, anonymize/mask, or exclude — per policy.",
      "Write the compliant version you would actually feed to Claude.",
    ],
    expectedOutput:
      "A field-by-field classification and a minimized, anonymized dataset that supports the task without exposing regulated identifiers.",
    solution:
      "Compliant handling = classify → minimize → anonymize/exclude → then use. Keep only what the task needs and strip regulated identifiers. Instructing the model to 'forget' data is NOT a substitute for these controls.",
  },
  {
    id: "d6-lab-2",
    title: "Appropriate-use decision cards",
    objective:
      "Build judgment for distinguishing appropriate from inappropriate use cases.",
    difficulty: "Intermediate",
    estimatedTime: "20 min",
    prerequisites: ["Familiarity with your org's AI policy"],
    steps: [
      "Write 6 candidate use cases (mix clearly-fine, clearly-not, and borderline).",
      "For each, ask: privacy respected? honest/non-deceptive? fair/unbiased? policy-compliant? human accountable?",
      "Label each Appropriate, Inappropriate, or Escalate.",
      "For borderline cases, note who you'd escalate to and why.",
      "Summarize your personal 'red lines' in three bullet points.",
    ],
    expectedOutput:
      "A set of labeled decision cards plus three personal red lines for AI use.",
    solution:
      "Inappropriate use includes unreviewed high-stakes decisions about people, deceptive/manipulative content, and mishandling regulated data. When unsure, escalate — governance is a judgment about privacy, honesty, fairness, policy, and accountability.",
  },
  {
    id: "d6-lab-3",
    title: "Bias and ethics review pass",
    objective:
      "Add an ethics lens to output review, beyond factual accuracy.",
    difficulty: "Intermediate",
    estimatedTime: "20 min",
    prerequisites: ["An AI-drafted piece of content"],
    steps: [
      "Take an AI-drafted output aimed at a broad audience.",
      "Scan for unfair generalizations, stereotypes, or loaded language.",
      "Scan for claims that could mislead (e.g., unsubstantiated benefits).",
      "Rewrite to remove bias and unsupported claims; note where legal/policy review is needed.",
      "Add a one-line transparency note about AI assistance if appropriate for the context.",
    ],
    expectedOutput:
      "A revised output free of biased or deceptive content, with review/transparency notes where needed.",
    solution:
      "Ethical review complements accuracy checks: remove bias and unsupported/deceptive claims, route sensitive claims to proper review, and be transparent about AI assistance where appropriate — keeping a human accountable throughout.",
  },
];
