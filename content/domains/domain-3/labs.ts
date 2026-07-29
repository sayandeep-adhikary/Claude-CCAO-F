import type { Lab } from "@/lib/types";

export const domain3Labs: Lab[] = [
  {
    id: "d3-lab-1",
    title: "Model-selection decision drill",
    objective:
      "Practice matching model tiers to tasks by cost, speed, and quality requirements.",
    difficulty: "Beginner",
    estimatedTime: "15 min",
    prerequisites: ["Understanding of Haiku/Sonnet/Opus positioning"],
    steps: [
      "List 6 real tasks from your work (e.g., bulk ticket tagging, a board memo, a legal summary, quick email replies, data classification, a nuanced strategy synthesis).",
      "For each, note volume (low/high), complexity (low/high), and quality stakes (low/high).",
      "Assign a tier: Haiku (fast/cheap), Sonnet (balanced), or Opus (deep reasoning).",
      "Justify each choice in one sentence referencing cost/speed/quality.",
      "Identify any task where you could split steps across tiers to save cost.",
    ],
    expectedOutput:
      "A table mapping each task to a tier with a one-line justification, plus at least one example of tiered routing.",
    solution:
      "High-volume/low-complexity → Haiku; balanced everyday → Sonnet; low-volume/high-complexity/high-stakes → Opus. The key insight: default to the cheapest tier that meets the quality bar, and escalate tiers only where reasoning genuinely demands it.",
  },
  {
    id: "d3-lab-2",
    title: "Stand up a Project for a recurring workflow",
    objective:
      "Configure a Project so a recurring deliverable inherits consistent instructions and knowledge.",
    difficulty: "Intermediate",
    estimatedTime: "25 min",
    prerequisites: ["Access to Claude Projects", "A recurring deliverable (e.g., weekly report)"],
    steps: [
      "Create a new Project for the recurring deliverable.",
      "Write custom instructions: role, audience, tone, required sections, and formatting rules.",
      "Upload the reference material the deliverable always needs (template, glossary, key figures).",
      "Start a chat inside the Project and produce this period's deliverable.",
      "Note what you did NOT have to re-explain compared to a blank chat.",
    ],
    expectedOutput:
      "A working Project that produces the deliverable with consistent structure and context, with far less repeated setup than a one-off chat.",
    solution:
      "Projects persist shared instructions and knowledge across chats, so recurring work stays consistent and fast to produce. This directly reduces context re-explaining and drift — a core reason to choose Projects over one-off chats.",
  },
  {
    id: "d3-lab-3",
    title: "Manage a runaway context window",
    objective:
      "Experience context limits and practice the summarize-and-restart technique.",
    difficulty: "Intermediate",
    estimatedTime: "20 min",
    prerequisites: ["Access to Claude"],
    steps: [
      "Start a long, multi-topic conversation with several constraints (tone, format, must-include facts).",
      "Keep adding tangents until the model starts dropping earlier constraints.",
      "Ask Claude to 'summarize the key decisions, constraints, and facts we've established so far.'",
      "Open a fresh conversation, paste the summary as the opening context, and continue the task.",
      "Compare reliability before and after the restart.",
    ],
    expectedOutput:
      "A concise context summary and a fresh conversation that reliably honors the constraints the bloated chat had started to forget.",
    solution:
      "The context window is finite. When a conversation grows too large or drifts, extracting the essentials into a summary and restarting (or persisting them in a Project) restores focus. This is the practical answer to 'when to restart, summarize, or persist.'",
  },
];
