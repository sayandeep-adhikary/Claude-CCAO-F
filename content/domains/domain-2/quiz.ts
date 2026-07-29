import type { Question } from "@/lib/types";

export const domain2Quiz: Question[] = [
  // ---------- Multiple choice (10) ----------
  {
    id: "d2-mcq-1",
    type: "mcq",
    domain: 2,
    prompt:
      "Claude produces a summary of a regulation that cites 'Section 7(b)(3)' with high confidence. Before sending it to compliance, what should you do?",
    options: [
      "Send it — the confident tone signals accuracy",
      "Verify the cited section against the official regulation text",
      "Ask Claude to rate its own confidence and send if high",
      "Reword it to sound more formal, then send",
    ],
    answer: [1],
    explanation:
      "Models can fabricate specific-looking details such as citation numbers (a hallucination). Citations bound for a compliance audience must be validated against an authoritative source. Self-reported confidence is not a reliable accuracy signal.",
  },
  {
    id: "d2-mcq-2",
    type: "mcq",
    domain: 2,
    prompt: "What is a hallucination in the context of an LLM output?",
    options: [
      "A response that is too long",
      "A confident statement that is false, unsupported, or fabricated",
      "A response written in the wrong tone",
      "A refusal to answer a question",
    ],
    answer: [1],
    explanation:
      "A hallucination is output that sounds plausible and confident but is factually wrong or invented (e.g., fake citations, statistics, or quotes). Confidence in tone is unrelated to correctness.",
  },
  {
    id: "d2-mcq-3",
    type: "mcq",
    domain: 2,
    prompt:
      "Which two dimensions best summarize a first-pass quality check of an output?",
    options: [
      "Length and font",
      "Accuracy and completeness",
      "Speed and cost",
      "Tone and color",
    ],
    answer: [1],
    explanation:
      "Evaluating outputs starts with accuracy (is it correct?) and completeness (does it cover everything required?). Other factors matter but these two are the core of validation.",
  },
  {
    id: "d2-mcq-4",
    type: "mcq",
    domain: 2,
    prompt:
      "Which task most clearly requires mandatory human review before use?",
    options: [
      "Brainstorming internal team-lunch ideas",
      "Drafting a legal contract clause that will be signed",
      "Rewriting a personal to-do list",
      "Suggesting synonyms for a blog title",
    ],
    answer: [1],
    explanation:
      "High-stakes, legally binding, regulated, or externally published outputs require human (often expert) review. Low-stakes, reversible, internal tasks generally do not.",
  },
  {
    id: "d2-mcq-5",
    type: "mcq",
    domain: 2,
    prompt:
      "You ask for a market-size figure and Claude gives an exact number with a source you cannot find. The best interpretation is:",
    options: [
      "The number is definitely correct because a source was named",
      "Treat it as unverified — the source may be fabricated or misremembered; confirm independently",
      "Named sources are always real, so accept it",
      "Delete the whole answer as useless",
    ],
    answer: [1],
    explanation:
      "A named-but-unfindable source is a classic hallucination signal. Treat the claim as unverified and confirm against a real, authoritative source before relying on it.",
  },
  {
    id: "d2-mcq-6",
    type: "mcq",
    domain: 2,
    prompt:
      "Which output format is most appropriate for a long, standalone document the user will iterate on and reuse?",
    options: [
      "A quick inline chat reply",
      "An artifact (a dedicated, editable output panel)",
      "A one-word answer",
      "A voice memo",
    ],
    answer: [1],
    explanation:
      "Artifacts are designed for substantial, reusable, editable content (documents, code, tables) that lives separately from the chat, making iteration and reuse easier. Inline replies suit short, conversational answers.",
  },
  {
    id: "d2-mcq-7",
    type: "mcq",
    domain: 2,
    prompt:
      "A report about hiring recommends only candidates from one demographic without job-relevant justification. This is an example of:",
    options: [
      "A formatting error",
      "Bias that should be identified and corrected",
      "A hallucination of dates",
      "An acceptable optimization",
    ],
    answer: [1],
    explanation:
      "Recommendations skewed by demographic factors without job-relevant justification reflect bias. Part of output evaluation is spotting and correcting biased or unfair content.",
  },
  {
    id: "d2-mcq-8",
    type: "mcq",
    domain: 2,
    prompt:
      "The same output must go to executives and to frontline staff. The best approach is to:",
    options: [
      "Send the identical text to both audiences",
      "Adapt tone, depth, and detail for each audience while keeping facts consistent",
      "Only send it to executives",
      "Make it as technical as possible for everyone",
    ],
    answer: [1],
    explanation:
      "Editing and adapting outputs for the intended audience is a Domain 2 objective. Executives want concise, decision-focused framing; frontline staff may need step-level detail — but the underlying facts stay the same.",
  },
  {
    id: "d2-mcq-9",
    type: "mcq",
    domain: 2,
    prompt:
      "Which technique best cross-checks a factual claim Claude made?",
    options: [
      "Ask Claude the same question again in the same chat and trust a matching answer",
      "Compare the claim against an independent authoritative source",
      "Increase the temperature and re-read",
      "Assume it is right if it is well written",
    ],
    answer: [1],
    explanation:
      "Independent verification against an authoritative source is the reliable check. Re-asking in the same conversation can repeat the same error; polished writing is not evidence of accuracy.",
  },
  {
    id: "d2-mcq-10",
    type: "mcq",
    domain: 2,
    prompt:
      "You need to feed Claude's output into a spreadsheet automatically. Which output format is best?",
    options: [
      "Free-flowing prose",
      "Structured data (e.g., a table or JSON with defined fields)",
      "A poem",
      "A screenshot",
    ],
    answer: [1],
    explanation:
      "Selecting the right output format is a Domain 2 skill. Structured data (tables, JSON) is machine-parseable and maps cleanly into downstream tools like spreadsheets.",
  },

  // ---------- True / False (5) ----------
  {
    id: "d2-tf-1",
    type: "truefalse",
    domain: 2,
    prompt:
      "True or False: A confident tone from Claude is reliable evidence that a claim is accurate.",
    options: ["True", "False"],
    answer: [1],
    explanation:
      "False. Confidence in phrasing is unrelated to factual accuracy; confident-sounding output can still be a hallucination.",
  },
  {
    id: "d2-tf-2",
    type: "truefalse",
    domain: 2,
    prompt:
      "True or False: Higher-stakes and irreversible outputs warrant more verification and human review.",
    options: ["True", "False"],
    answer: [0],
    explanation:
      "True. The level of scrutiny should scale with the stakes, reversibility, and audience of the output.",
  },
  {
    id: "d2-tf-3",
    type: "truefalse",
    domain: 2,
    prompt:
      "True or False: Fabricated citations and invented statistics are common forms of hallucination.",
    options: ["True", "False"],
    answer: [0],
    explanation:
      "True. Specific-looking but false details — citations, figures, quotes, URLs — are typical hallucinations and must be verified.",
  },
  {
    id: "d2-tf-4",
    type: "truefalse",
    domain: 2,
    prompt:
      "True or False: Adapting an output for a different audience means changing the underlying facts.",
    options: ["True", "False"],
    answer: [1],
    explanation:
      "False. Adaptation changes tone, depth, and framing for the audience while keeping the facts consistent.",
  },
  {
    id: "d2-tf-5",
    type: "truefalse",
    domain: 2,
    prompt:
      "True or False: Structured data formats are better than prose when the output must be processed by another system.",
    options: ["True", "False"],
    answer: [0],
    explanation:
      "True. Tables and JSON with defined fields are machine-parseable and integrate cleanly with downstream tools.",
  },

  // ---------- Scenario (5) ----------
  {
    id: "d2-sc-1",
    type: "scenario",
    domain: 2,
    prompt:
      "Scenario: Claude drafts a customer-facing FAQ that includes a specific refund window ('30 days'). Your policy says 14 days. What is the best action?",
    options: [
      "Publish it — Claude is usually right",
      "Correct the figure to match the authoritative policy before publishing",
      "Ask Claude to pick the number it prefers",
      "Publish and add a disclaimer that facts may be wrong",
    ],
    answer: [1],
    explanation:
      "Outputs must be validated against authoritative internal sources. The policy is the source of truth; the incorrect figure must be corrected before anything customer-facing is published.",
  },
  {
    id: "d2-sc-2",
    type: "scenario",
    domain: 2,
    prompt:
      "Scenario: A research summary contradicts itself — one paragraph says revenue rose, another says it fell. What does this indicate and what should you do?",
    options: [
      "Nothing — minor style issue",
      "An internal inconsistency; reconcile against source data before using it",
      "A formatting bug you can ignore",
      "Proof the data is correct because both views are shown",
    ],
    answer: [1],
    explanation:
      "Contradictions within an output are an inconsistency signal. Evaluate against the source data, resolve which claim is correct, and fix the summary before relying on it.",
  },
  {
    id: "d2-sc-3",
    type: "scenario",
    domain: 2,
    prompt:
      "Scenario: You need a board-ready one-pager and a detailed appendix from the same analysis. Best approach?",
    options: [
      "Send the detailed appendix to the board as-is",
      "Produce two adaptations: a concise decision-focused one-pager and a detailed appendix, with consistent facts",
      "Only produce the one-pager and skip detail",
      "Ask the board to read the raw analysis",
    ],
    answer: [1],
    explanation:
      "Curating and adapting the same information into audience-appropriate formats — concise for the board, detailed for the appendix — while keeping facts consistent is exactly the Domain 2 skill.",
  },
  {
    id: "d2-sc-4",
    type: "scenario",
    domain: 2,
    prompt:
      "Scenario: Claude confidently answers a niche legal question outside your expertise, and the stakes are high. What is the responsible step?",
    options: [
      "Act on it immediately to save time",
      "Route it for expert human review / escalate before acting",
      "Trust it because it sounded authoritative",
      "Ask Claude if it is sure and then act",
    ],
    answer: [1],
    explanation:
      "When stakes are high and the topic is outside your competence, determine that human/expert verification is required and escalate rather than acting on unverified output.",
  },
  {
    id: "d2-sc-5",
    type: "scenario",
    domain: 2,
    prompt:
      "Scenario: You must compare two Claude drafts to choose the stronger one. What is the most reliable method?",
    options: [
      "Pick the longer draft",
      "Evaluate both against explicit criteria (accuracy, completeness, tone, format) and choose based on them",
      "Pick whichever came first",
      "Pick the one with more bullet points",
    ],
    answer: [1],
    explanation:
      "Comparing outputs should be criteria-based (accuracy, completeness, audience fit, format), not based on superficial signals like length or order.",
  },

  // ---------- Fill in the blank (5) ----------
  {
    id: "d2-fill-1",
    type: "fill",
    domain: 2,
    prompt:
      "A confident but false or fabricated statement from a model is called a ____.",
    options: ["hallucination", "citation", "refusal", "template"],
    answer: [0],
    explanation:
      "Hallucinations are plausible-sounding but incorrect or invented outputs.",
  },
  {
    id: "d2-fill-2",
    type: "fill",
    domain: 2,
    prompt:
      "Confirming a claim against an authoritative source is called ____.",
    options: ["formatting", "fact-checking", "summarizing", "brainstorming"],
    answer: [1],
    explanation:
      "Fact-checking validates claims against reliable, authoritative sources.",
  },
  {
    id: "d2-fill-3",
    type: "fill",
    domain: 2,
    prompt:
      "The two core first-pass quality dimensions are accuracy and ____.",
    options: ["completeness", "length", "color", "speed"],
    answer: [0],
    explanation:
      "Accuracy and completeness are the primary checks when evaluating an output.",
  },
  {
    id: "d2-fill-4",
    type: "fill",
    domain: 2,
    prompt:
      "A dedicated, editable output panel for substantial reusable content is called an ____.",
    options: ["artifact", "inline reply", "email", "alert"],
    answer: [0],
    explanation:
      "Artifacts hold larger, reusable, editable outputs separate from the chat.",
  },
  {
    id: "d2-fill-5",
    type: "fill",
    domain: 2,
    prompt:
      "Systematic, job-irrelevant skew that unfairly favors or disfavors a group is called ____.",
    options: ["bias", "latency", "syntax", "throughput"],
    answer: [0],
    explanation:
      "Bias is unfair skew in output that evaluators must identify and correct.",
  },
];
