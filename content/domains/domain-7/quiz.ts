import type { Question } from "@/lib/types";

export const domain7Quiz: Question[] = [
  // ---------- Multiple choice (10) ----------
  {
    id: "d7-mcq-1",
    type: "mcq",
    domain: 7,
    prompt:
      "A prompt keeps returning vague, generic answers. What is the best first troubleshooting step?",
    options: [
      "Give up and do it manually",
      "Diagnose the prompt: add missing context, audience, constraints, and a clear output format",
      "Switch to a completely different AI vendor",
      "Send the same prompt repeatedly",
    ],
    answer: [1],
    explanation:
      "Underperforming prompts are usually under-specified. Diagnose what's missing (context, audience, constraints, format) and refine — the fastest, highest-leverage fix.",
  },
  {
    id: "d7-mcq-2",
    type: "mcq",
    domain: 7,
    prompt:
      "What does it mean to 'adjust your approach based on feedback and results'?",
    options: [
      "Ignore results and keep the same method",
      "Use the observed output quality to iteratively change the prompt, model, or workflow",
      "Only change the font",
      "Blame the model and stop",
    ],
    answer: [1],
    explanation:
      "Optimization is data-driven: observe results, then adjust prompt, decomposition, model choice, or workflow accordingly, and re-test.",
  },
  {
    id: "d7-mcq-3",
    type: "mcq",
    domain: 7,
    prompt:
      "A complex task produces incomplete results no matter how you word the single prompt. Best fix?",
    options: [
      "Make the prompt one long run-on sentence",
      "Decompose the task into ordered steps and validate each",
      "Use a weaker model",
      "Remove all instructions",
    ],
    answer: [1],
    explanation:
      "When a single prompt can't reliably complete a complex task, decomposition into ordered, checkable steps is the standard optimization.",
  },
  {
    id: "d7-mcq-4",
    type: "mcq",
    domain: 7,
    prompt:
      "Outputs are good but far too slow/expensive for a high-volume task. What should you optimize?",
    options: [
      "Nothing — cost never matters",
      "Consider a faster/cheaper model tier for the simple parts and reserve the capable model for hard steps",
      "Always use the largest model",
      "Add irrelevant text to the prompt",
    ],
    answer: [1],
    explanation:
      "Efficiency optimization includes right-sizing the model: route simple/high-volume steps to a cheaper/faster tier and reserve capable models for genuinely hard reasoning.",
  },
  {
    id: "d7-mcq-5",
    type: "mcq",
    domain: 7,
    prompt:
      "A long conversation's answers have degraded and it ignores earlier instructions. Likely cause and fix?",
    options: [
      "The model is broken; replace it",
      "Context bloat/drift; summarize key context and restart a focused chat (or persist it in a Project)",
      "Too few words; add more tangents",
      "Nothing can be done",
    ],
    answer: [1],
    explanation:
      "Degradation in very long chats is usually context bloat/drift. Summarize the essentials and restart, or persist them in a Project — a Domain 3 technique applied to troubleshooting.",
  },
  {
    id: "d7-mcq-6",
    type: "mcq",
    domain: 7,
    prompt:
      "Which is the most systematic way to improve a weak prompt?",
    options: [
      "Change many things at once and hope",
      "Change one variable at a time and compare outputs to see what helped",
      "Never change anything",
      "Randomly reword until it works",
    ],
    answer: [1],
    explanation:
      "Changing one variable at a time isolates cause and effect, so you learn what actually improved the output rather than guessing.",
  },
  {
    id: "d7-mcq-7",
    type: "mcq",
    domain: 7,
    prompt:
      "The output format is inconsistent across runs. Best optimization?",
    options: [
      "Describe the format more vaguely",
      "Provide an explicit template/schema and, if helpful, a few-shot example",
      "Ask for 'something nice'",
      "Remove format instructions entirely",
    ],
    answer: [1],
    explanation:
      "A concrete template/schema (optionally with a few-shot example) constrains structure, fixing inconsistent formatting.",
  },
  {
    id: "d7-mcq-8",
    type: "mcq",
    domain: 7,
    prompt:
      "An output is confidently wrong on facts. Beyond fixing this instance, what optimization reduces recurrence?",
    options: [
      "Trust the model more",
      "Add a verification step to the workflow and ground the task in authoritative sources/knowledge",
      "Increase the response length",
      "Stop checking outputs",
    ],
    answer: [1],
    explanation:
      "To reduce recurring factual errors, build verification into the workflow and ground the task in authoritative sources (links Domain 7 to Domains 2 and 5).",
  },
  {
    id: "d7-mcq-9",
    type: "mcq",
    domain: 7,
    prompt:
      "Which mindset best fits workflow optimization?",
    options: [
      "Set it once and never revisit",
      "Continuously measure results and refine prompts, steps, and tooling for efficiency and quality",
      "Optimize only when everything breaks",
      "Optimize by removing all human review",
    ],
    answer: [1],
    explanation:
      "Optimization is continuous improvement: measure, refine, and re-test — not a one-time setup, and not at the expense of necessary review.",
  },
  {
    id: "d7-mcq-10",
    type: "mcq",
    domain: 7,
    prompt:
      "Users report the assistant sometimes breaks a hard rule (e.g., promises refunds). Best durable fix?",
    options: [
      "Remind each user individually every time",
      "Strengthen the custom instructions/configuration with an explicit rule and test it",
      "Ignore it",
      "Switch vendors",
    ],
    answer: [1],
    explanation:
      "A recurring rule violation is best fixed at the configuration level (explicit instruction) and then tested — a durable fix rather than per-user reminders.",
  },

  // ---------- True / False (5) ----------
  {
    id: "d7-tf-1",
    type: "truefalse",
    domain: 7,
    prompt:
      "True or False: Vague, generic outputs usually indicate an under-specified prompt.",
    options: ["True", "False"],
    answer: [0],
    explanation:
      "True. Missing context, audience, constraints, or format is the typical cause of generic output.",
  },
  {
    id: "d7-tf-2",
    type: "truefalse",
    domain: 7,
    prompt:
      "True or False: Changing one variable at a time helps you learn what actually improved an output.",
    options: ["True", "False"],
    answer: [0],
    explanation:
      "True. Isolating variables reveals cause and effect during optimization.",
  },
  {
    id: "d7-tf-3",
    type: "truefalse",
    domain: 7,
    prompt:
      "True or False: The best fix for a slow, expensive high-volume task is always to use the largest model.",
    options: ["True", "False"],
    answer: [1],
    explanation:
      "False. Right-size the model — cheaper/faster tiers for simple high-volume work optimize cost and speed.",
  },
  {
    id: "d7-tf-4",
    type: "truefalse",
    domain: 7,
    prompt:
      "True or False: Decomposition can fix a complex task that a single prompt completes only partially.",
    options: ["True", "False"],
    answer: [0],
    explanation:
      "True. Breaking the task into ordered, checkable steps improves completeness and reliability.",
  },
  {
    id: "d7-tf-5",
    type: "truefalse",
    domain: 7,
    prompt:
      "True or False: Optimization is a one-time setup that never needs revisiting.",
    options: ["True", "False"],
    answer: [1],
    explanation:
      "False. Optimization is continuous: measure results and refine over time.",
  },

  // ---------- Scenario (5) ----------
  {
    id: "d7-sc-1",
    type: "scenario",
    domain: 7,
    prompt:
      "Scenario: A summarization prompt keeps dropping key figures. What targeted fix helps most?",
    options: [
      "Ask it to 'try harder'",
      "Instruct it to preserve all figures and dates verbatim, and test again",
      "Shorten the source randomly",
      "Switch vendors",
    ],
    answer: [1],
    explanation:
      "Name the exact failure mode: require verbatim preservation of figures/dates, then re-test — a precise, effective adjustment.",
  },
  {
    id: "d7-sc-2",
    type: "scenario",
    domain: 7,
    prompt:
      "Scenario: A multi-step report is unreliable in one prompt. How do you optimize?",
    options: [
      "Cram more into the single prompt",
      "Decompose into extract → outline → expand → review, validating each step",
      "Use a weaker model to save money",
      "Remove the review step",
    ],
    answer: [1],
    explanation:
      "Decomposition with validation at each step is the standard optimization for unreliable complex tasks.",
  },
  {
    id: "d7-sc-3",
    type: "scenario",
    domain: 7,
    prompt:
      "Scenario: Answers were great yesterday but poor today in the same long thread. Best action?",
    options: [
      "Keep adding messages",
      "Summarize the key context and continue in a fresh chat (or persist it in a Project)",
      "Blame the model and stop",
      "Delete your account",
    ],
    answer: [1],
    explanation:
      "Context drift in long threads is fixed by summarizing and restarting, or persisting context in a Project.",
  },
  {
    id: "d7-sc-4",
    type: "scenario",
    domain: 7,
    prompt:
      "Scenario: Two prompt versions exist and you're unsure which is better. How do you decide?",
    options: [
      "Pick the longer one",
      "Run both on the same inputs and compare outputs against explicit quality criteria",
      "Pick the first one written",
      "Flip a coin",
    ],
    answer: [1],
    explanation:
      "A/B comparison on identical inputs against clear criteria is the reliable way to choose the better prompt.",
  },
  {
    id: "d7-sc-5",
    type: "scenario",
    domain: 7,
    prompt:
      "Scenario: A workflow's AI step recurrently makes the same factual error. Best durable optimization?",
    options: [
      "Fix each output by hand forever",
      "Ground the step in an authoritative knowledge source and add a verification checkpoint",
      "Ignore the error",
      "Increase output length",
    ],
    answer: [1],
    explanation:
      "Recurring factual errors are best addressed by grounding in authoritative sources and adding verification — a systemic fix, not a per-instance patch.",
  },

  // ---------- Fill in the blank (5) ----------
  {
    id: "d7-fill-1",
    type: "fill",
    domain: 7,
    prompt:
      "Generic, vague output usually means the prompt is ____-specified.",
    options: ["under", "over", "double", "self"],
    answer: [0],
    explanation: "Under-specified prompts lack context, constraints, or format.",
  },
  {
    id: "d7-fill-2",
    type: "fill",
    domain: 7,
    prompt:
      "Changing ____ variable at a time isolates what improved an output.",
    options: ["one", "every", "no", "random"],
    answer: [0],
    explanation: "Isolating one variable reveals cause and effect.",
  },
  {
    id: "d7-fill-3",
    type: "fill",
    domain: 7,
    prompt:
      "Breaking an unreliable complex task into ordered steps is called ____.",
    options: ["decomposition", "compression", "escalation", "duplication"],
    answer: [0],
    explanation: "Decomposition improves completeness and reliability.",
  },
  {
    id: "d7-fill-4",
    type: "fill",
    domain: 7,
    prompt:
      "Degraded answers in a very long chat are often caused by context ____.",
    options: ["drift", "color", "font", "speed"],
    answer: [0],
    explanation: "Context bloat/drift degrades long conversations; summarize/restart.",
  },
  {
    id: "d7-fill-5",
    type: "fill",
    domain: 7,
    prompt:
      "Optimization is ____ improvement: measure results, then refine.",
    options: ["continuous", "one-time", "accidental", "forbidden"],
    answer: [0],
    explanation: "Optimization is an ongoing measure-and-refine cycle.",
  },
];
