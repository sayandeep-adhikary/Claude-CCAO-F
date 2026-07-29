import type { Question } from "@/lib/types";

export const domain3Quiz: Question[] = [
  // ---------- Multiple choice (10) ----------
  {
    id: "d3-mcq-1",
    type: "mcq",
    domain: 3,
    prompt:
      "You must generate a high volume of short customer-reply drafts where speed and cost matter more than deep reasoning. Which choice best fits?",
    options: [
      "Use the most capable, highest-cost model for every reply to maximize quality",
      "Use a faster, lower-cost model suited to straightforward, high-volume tasks",
      "Disable all product features to reduce cost",
      "Switch to a different AI platform",
    ],
    answer: [1],
    explanation:
      "Aligning model selection with task requirements means matching a faster, lower-cost model (e.g., Haiku) to straightforward, high-volume work and reserving the most capable model for complex reasoning. Always using the top model wastes cost and latency budget.",
  },
  {
    id: "d3-mcq-2",
    type: "mcq",
    domain: 3,
    prompt:
      "Which statement best describes the general trade-off across Claude model tiers?",
    options: [
      "Haiku is the most capable; Opus is the fastest",
      "Haiku prioritizes speed/cost; Opus prioritizes deep reasoning; Sonnet balances the two",
      "All tiers are identical except in name",
      "Opus is always the cheapest option",
    ],
    answer: [1],
    explanation:
      "Haiku favors speed and low cost for simpler high-volume tasks; Opus offers the strongest reasoning at higher cost/latency; Sonnet is the balanced middle ground.",
  },
  {
    id: "d3-mcq-3",
    type: "mcq",
    domain: 3,
    prompt:
      "A task involves complex, multi-step legal-style reasoning where quality is paramount and volume is low. Which tier is most appropriate?",
    options: ["Haiku", "Sonnet", "Opus", "None — avoid AI entirely"],
    answer: [2],
    explanation:
      "For the hardest reasoning where quality matters most and volume is low, the most capable tier (Opus) is justified despite higher cost and latency.",
  },
  {
    id: "d3-mcq-4",
    type: "mcq",
    domain: 3,
    prompt:
      "You want to group related chats around shared instructions and uploaded reference material for a recurring workstream. Which Claude feature fits best?",
    options: [
      "A one-off chat",
      "A Project",
      "A single artifact",
      "Research mode only",
    ],
    answer: [1],
    explanation:
      "Projects group conversations with shared custom instructions and knowledge sources, making them ideal for recurring workstreams that need consistent context.",
  },
  {
    id: "d3-mcq-5",
    type: "mcq",
    domain: 3,
    prompt:
      "Which feature is most appropriate for producing a long, standalone document the user will edit and reuse?",
    options: ["Inline chat message", "Artifact", "A quick one-line reply", "A model downgrade"],
    answer: [1],
    explanation:
      "Artifacts are dedicated, editable output panels designed for substantial, reusable content that lives separately from the conversation.",
  },
  {
    id: "d3-mcq-6",
    type: "mcq",
    domain: 3,
    prompt: "What is the context window?",
    options: [
      "The physical screen size of the app",
      "The maximum amount of text (tokens) the model can consider at once",
      "The time limit for a response",
      "The number of users in a Project",
    ],
    answer: [1],
    explanation:
      "The context window is the maximum amount of text, measured in tokens, that the model can take into account within a single conversation.",
  },
  {
    id: "d3-mcq-7",
    type: "mcq",
    domain: 3,
    prompt:
      "A very long conversation has drifted and the model seems to 'forget' earlier details. What is a reasonable action?",
    options: [
      "Keep adding messages indefinitely",
      "Summarize the key context and start a fresh, focused conversation (or persist key facts)",
      "Switch to a weaker model",
      "Assume the model is broken",
    ],
    answer: [1],
    explanation:
      "When context grows too large or drifts, summarizing the essentials and restarting (or persisting key facts, e.g., in a Project) restores focus and reliability.",
  },
  {
    id: "d3-mcq-8",
    type: "mcq",
    domain: 3,
    prompt:
      "Which task is the best candidate for the lowest-cost, fastest tier?",
    options: [
      "Synthesizing a nuanced 40-page strategy document",
      "Classifying thousands of short support tickets by category",
      "Multi-step financial modeling with edge cases",
      "Deep legal analysis of an ambiguous contract",
    ],
    answer: [1],
    explanation:
      "High-volume, low-complexity classification is ideal for a fast, low-cost tier. The other tasks involve complex reasoning that justifies a more capable model.",
  },
  {
    id: "d3-mcq-9",
    type: "mcq",
    domain: 3,
    prompt:
      "When is 'research mode' (in-depth, multi-source investigation) most appropriate over a standard chat reply?",
    options: [
      "For a one-word factual lookup",
      "For a broad question requiring gathering and synthesizing information from many sources",
      "To reduce token usage on trivial tasks",
      "To format a table",
    ],
    answer: [1],
    explanation:
      "Deeper research capabilities suit broad, open-ended questions that benefit from gathering and synthesizing multiple sources — overkill for a trivial lookup.",
  },
  {
    id: "d3-mcq-10",
    type: "mcq",
    domain: 3,
    prompt:
      "Which approach best balances quality, speed, and cost across a mixed workload?",
    options: [
      "Use Opus for absolutely everything",
      "Use Haiku for everything regardless of complexity",
      "Route simple/high-volume steps to a cheaper tier and hard reasoning to a more capable tier",
      "Randomly alternate models",
    ],
    answer: [2],
    explanation:
      "Matching each task (or sub-task) to the right tier — cheap/fast for simple work, capable for hard reasoning — optimizes the quality/speed/cost balance.",
  },

  // ---------- True / False (5) ----------
  {
    id: "d3-tf-1",
    type: "truefalse",
    domain: 3,
    prompt:
      "True or False: Using the most capable model for every task is the best default because it maximizes quality.",
    options: ["True", "False"],
    answer: [1],
    explanation:
      "False. Defaulting to the top model wastes cost and latency on simple tasks. Match the model to the task requirements.",
  },
  {
    id: "d3-tf-2",
    type: "truefalse",
    domain: 3,
    prompt:
      "True or False: Haiku generally favors speed and low cost, while Opus generally favors the deepest reasoning.",
    options: ["True", "False"],
    answer: [0],
    explanation:
      "True. That is the core positioning: Haiku fast/cheap, Opus most capable, Sonnet balanced.",
  },
  {
    id: "d3-tf-3",
    type: "truefalse",
    domain: 3,
    prompt:
      "True or False: The context window is effectively unlimited, so conversations never need to be summarized or restarted.",
    options: ["True", "False"],
    answer: [1],
    explanation:
      "False. The context window is finite; long or drifting conversations may need summarizing or a fresh start to stay reliable.",
  },
  {
    id: "d3-tf-4",
    type: "truefalse",
    domain: 3,
    prompt:
      "True or False: Projects let you attach shared instructions and knowledge sources to a group of related chats.",
    options: ["True", "False"],
    answer: [0],
    explanation:
      "True. Projects provide shared custom instructions and knowledge for recurring, related work.",
  },
  {
    id: "d3-tf-5",
    type: "truefalse",
    domain: 3,
    prompt:
      "True or False: Artifacts are best used for very short, one-line conversational answers.",
    options: ["True", "False"],
    answer: [1],
    explanation:
      "False. Artifacts suit substantial, reusable, editable content; short answers belong inline.",
  },

  // ---------- Scenario (5) ----------
  {
    id: "d3-sc-1",
    type: "scenario",
    domain: 3,
    prompt:
      "Scenario: Your team drafts 5,000 short appointment-reminder texts per day. Quality needs are modest but cost adds up. Best model choice?",
    options: [
      "Opus for every message",
      "The fastest, lowest-cost tier (Haiku) suited to simple, high-volume text",
      "A different platform",
      "Turn off Projects",
    ],
    answer: [1],
    explanation:
      "High volume + low complexity is the textbook case for the cheapest, fastest tier. Reserve capable models for tasks that actually need deep reasoning.",
  },
  {
    id: "d3-sc-2",
    type: "scenario",
    domain: 3,
    prompt:
      "Scenario: A recurring monthly board report always needs the same tone, template, and reference figures. Which setup reduces repeated re-explaining?",
    options: [
      "Start a brand-new chat each month and re-paste everything",
      "Create a Project with the template as instructions and the figures as knowledge sources",
      "Use a one-off artifact and delete it",
      "Switch models each month",
    ],
    answer: [1],
    explanation:
      "A Project persists shared instructions and knowledge, so the recurring report inherits consistent context without re-explaining every month.",
  },
  {
    id: "d3-sc-3",
    type: "scenario",
    domain: 3,
    prompt:
      "Scenario: A conversation has become extremely long and the model starts missing earlier constraints. What is the best fix?",
    options: [
      "Keep going and hope it remembers",
      "Summarize the key decisions/constraints and continue in a fresh conversation",
      "Immediately downgrade to Haiku",
      "Delete the account",
    ],
    answer: [1],
    explanation:
      "When context overflows or drifts, capturing the essentials in a summary and restarting keeps the model focused within its context window.",
  },
  {
    id: "d3-sc-4",
    type: "scenario",
    domain: 3,
    prompt:
      "Scenario: You need an in-depth competitive landscape synthesized from many sources, once, for a strategy offsite. Which product capability fits best?",
    options: [
      "A quick inline chat answer",
      "A deeper research capability that gathers and synthesizes multiple sources",
      "A high-volume batch of Haiku calls",
      "An artifact with no research",
    ],
    answer: [1],
    explanation:
      "Broad, multi-source synthesis is exactly what deeper research capabilities are for; a quick inline reply would be too shallow.",
  },
  {
    id: "d3-sc-5",
    type: "scenario",
    domain: 3,
    prompt:
      "Scenario: A workflow has one hard reasoning step and many trivial formatting steps. How should you allocate models to balance cost and quality?",
    options: [
      "Opus for all steps",
      "Haiku for all steps",
      "A capable tier for the hard reasoning step; a cheaper/faster tier for the trivial steps",
      "Pick a model at random per step",
    ],
    answer: [2],
    explanation:
      "Tiered routing — capable model where reasoning is hard, cheap model where work is trivial — gives the best overall quality/speed/cost outcome.",
  },

  // ---------- Fill in the blank (5) ----------
  {
    id: "d3-fill-1",
    type: "fill",
    domain: 3,
    prompt:
      "The maximum amount of text a model can consider at once is called the ____ window.",
    options: ["render", "context", "browser", "billing"],
    answer: [1],
    explanation:
      "The context window is the token limit the model can attend to in one conversation.",
  },
  {
    id: "d3-fill-2",
    type: "fill",
    domain: 3,
    prompt:
      "The fastest, lowest-cost Claude model tier is ____.",
    options: ["Opus", "Sonnet", "Haiku", "Turbo"],
    answer: [2],
    explanation: "Haiku is positioned as the fast, low-cost tier.",
  },
  {
    id: "d3-fill-3",
    type: "fill",
    domain: 3,
    prompt:
      "The most capable tier for the hardest reasoning is ____.",
    options: ["Haiku", "Opus", "Mini", "Nano"],
    answer: [1],
    explanation: "Opus is the most capable tier for complex reasoning.",
  },
  {
    id: "d3-fill-4",
    type: "fill",
    domain: 3,
    prompt:
      "A Claude feature that groups related chats with shared instructions and knowledge sources is a ____.",
    options: ["Project", "Ticket", "Macro", "Plugin"],
    answer: [0],
    explanation: "Projects bundle instructions and knowledge for related work.",
  },
  {
    id: "d3-fill-5",
    type: "fill",
    domain: 3,
    prompt:
      "A dedicated, editable output panel for substantial reusable content is an ____.",
    options: ["artifact", "inbox", "avatar", "index"],
    answer: [0],
    explanation: "Artifacts hold larger, reusable, editable outputs.",
  },
];
