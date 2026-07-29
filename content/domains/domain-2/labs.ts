import type { Lab } from "@/lib/types";

export const domain2Labs: Lab[] = [
  {
    id: "d2-lab-1",
    title: "Hunt the hallucination",
    objective:
      "Train your eye to spot fabricated facts and verify them against authoritative sources.",
    difficulty: "Beginner",
    estimatedTime: "20 min",
    prerequisites: ["Access to Claude", "Web access for verification"],
    steps: [
      "Ask Claude: 'Give me 5 statistics about remote work productivity, each with a source and a specific figure.'",
      "For each statistic, copy the named source and search for it independently.",
      "Mark each claim: Verified, Unverifiable (source not found), or Wrong (source says something else).",
      "Ask Claude the same question again in a NEW chat and compare — note any figures that changed between runs.",
      "Write a one-line rule for yourself about trusting unsourced or unfindable statistics.",
    ],
    expectedOutput:
      "A short table classifying each claim, showing that at least some 'confident' figures cannot be verified — demonstrating why independent fact-checking is required.",
    solution:
      "Confident, specific numbers with named sources are a top hallucination signal. Figures that change between runs, or sources you cannot locate, must be treated as unverified. The rule: never publish a statistic you have not confirmed against a real, authoritative source.",
  },
  {
    id: "d2-lab-2",
    title: "Build a validation checklist",
    objective:
      "Create a reusable checklist that decides accuracy, completeness, bias, and whether human review is needed.",
    difficulty: "Intermediate",
    estimatedTime: "25 min",
    prerequisites: ["Completed Lab 1", "A real draft output to test"],
    steps: [
      "Draft a checklist with four sections: Accuracy, Completeness, Bias/Fairness, Stakes & Review.",
      "Under Accuracy, list checks: facts verified against sources? citations real? figures/dates correct?",
      "Under Completeness, list: all required points covered? nothing contradictory? assumptions stated?",
      "Under Bias/Fairness: any group unfairly favored/disfavored without job-relevant reason? loaded language?",
      "Under Stakes & Review: is this high-stakes/irreversible/regulated/external? If yes → require human/expert review.",
      "Run a real Claude output through the checklist and record pass/fail for each item.",
    ],
    expectedOutput:
      "A one-page checklist and a completed run against a real output, ending in a clear decision: ship, edit, or escalate for human review.",
    solution:
      "A good checklist forces you to separate 'reads well' from 'is correct and complete.' The Stakes & Review section is the trigger for escalation: the higher the stakes, the lower your tolerance for unverified content.",
  },
  {
    id: "d2-lab-3",
    title: "One analysis, three audiences",
    objective:
      "Practice adapting and formatting the same facts for different audiences without changing the facts.",
    difficulty: "Intermediate",
    estimatedTime: "25 min",
    prerequisites: ["A short analysis or dataset summary"],
    steps: [
      "Ask Claude to produce a base analysis of your data with the key facts and figures.",
      "Adaptation 1 — Executive one-pager: 'Rewrite for executives: 5 bullets, decision-focused, no jargon.'",
      "Adaptation 2 — Frontline how-to: 'Rewrite for frontline staff: step-by-step, plain language.'",
      "Adaptation 3 — Structured export: 'Output the same figures as a table with columns Metric, Value, Change.'",
      "Verify that all three versions report identical numbers; fix any drift.",
    ],
    expectedOutput:
      "Three audience-appropriate outputs (concise, procedural, and structured) that all agree on the underlying facts.",
    solution:
      "Adaptation changes tone, depth, and format — never the facts. Checking that all three versions carry identical figures is the validation step that catches accidental fact drift during rewriting.",
  },
];
