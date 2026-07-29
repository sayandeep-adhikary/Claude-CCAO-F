import type { Question } from "@/lib/types";

export const domain6Quiz: Question[] = [
  // ---------- Multiple choice (10) ----------
  {
    id: "d6-mcq-1",
    type: "mcq",
    domain: 6,
    prompt:
      "A project manager wants to upload a spreadsheet of customer names and account numbers for trend analysis, but policy restricts sharing regulated personal data. Best action?",
    options: [
      "Upload as-is since the analysis is internal",
      "Remove or anonymize the personal identifiers before uploading, consistent with policy",
      "Upload but instruct Claude not to retain it",
      "Skip the analysis entirely",
    ],
    answer: [1],
    explanation:
      "Applying data-sensitivity and privacy safeguards means anonymizing or removing regulated identifiers before use, so the analysis can proceed without exposing protected data. Uploading as-is violates policy; telling the model not to retain data is not a valid control; abandoning the task is unnecessary when anonymization enables it.",
  },
  {
    id: "d6-mcq-2",
    type: "mcq",
    domain: 6,
    prompt: "Which is an example of an INAPPROPRIATE use case for an Associate?",
    options: [
      "Drafting a customer FAQ from approved materials",
      "Using Claude to make a final, unreviewed hiring or medical decision that affects a person",
      "Brainstorming campaign ideas",
      "Summarizing a public report",
    ],
    answer: [1],
    explanation:
      "High-stakes decisions about people (hiring, medical, legal) should not be delegated to AI unreviewed. Identifying appropriate vs. inappropriate use cases is a core governance skill.",
  },
  {
    id: "d6-mcq-3",
    type: "mcq",
    domain: 6,
    prompt:
      "Why should you follow your organization's AI policy even when a task seems harmless?",
    options: [
      "Policies are optional suggestions",
      "Policies encode legal, privacy, and risk requirements that individuals may not fully see",
      "To slow work down deliberately",
      "Because AI never makes mistakes",
    ],
    answer: [1],
    explanation:
      "Organizational AI policies exist to manage legal, regulatory, privacy, and reputational risk. Following them protects the individual and the organization, even when a task looks low-risk.",
  },
  {
    id: "d6-mcq-4",
    type: "mcq",
    domain: 6,
    prompt: "Which is the best example of applying a data-sensitivity safeguard?",
    options: [
      "Pasting confidential contracts into any tool available",
      "Classifying data (public/internal/regulated) and handling each per policy before using it with AI",
      "Assuming all data is safe to share",
      "Emailing customer data to yourself first",
    ],
    answer: [1],
    explanation:
      "Data-sensitivity safeguards start with classification and then applying the right handling for each class (e.g., anonymize or don't share regulated data).",
  },
  {
    id: "d6-mcq-5",
    type: "mcq",
    domain: 6,
    prompt:
      "An output could reinforce an unfair stereotype about a group. What is the responsible action?",
    options: [
      "Publish it — it sounds fluent",
      "Identify the bias and correct it; consider the ethical impact before using the output",
      "Ignore it; bias isn't your concern",
      "Add more of the same content",
    ],
    answer: [1],
    explanation:
      "Understanding ethical implications includes recognizing and correcting biased or harmful content before it is used, not just checking factual accuracy.",
  },
  {
    id: "d6-mcq-6",
    type: "mcq",
    domain: 6,
    prompt:
      "Which best reflects responsible transparency about AI use?",
    options: [
      "Never tell anyone AI was involved",
      "Be transparent where appropriate (e.g., disclose AI assistance per policy/context) and keep humans accountable",
      "Claim AI outputs are human-authored to build trust",
      "Hide all AI involvement to avoid questions",
    ],
    answer: [1],
    explanation:
      "Responsible use includes appropriate transparency and clear human accountability, rather than concealing or misrepresenting AI involvement.",
  },
  {
    id: "d6-mcq-7",
    type: "mcq",
    domain: 6,
    prompt:
      "A colleague suggests using AI to generate content that could deceive customers. What should you do?",
    options: [
      "Do it if it boosts sales",
      "Decline — deceptive use is an inappropriate, unethical use case; raise it per policy",
      "Do it quietly",
      "Ask Claude to make the deception more convincing",
    ],
    answer: [1],
    explanation:
      "Deceptive or manipulative use is inappropriate and unethical. Recognizing and declining such use cases — and escalating per policy — is part of responsible use.",
  },
  {
    id: "d6-mcq-8",
    type: "mcq",
    domain: 6,
    prompt:
      "Regulated personal data must be analyzed. Which sequence is compliant?",
    options: [
      "Analyze first, worry about privacy later",
      "Classify → minimize/anonymize → confirm policy allows it → then analyze",
      "Share broadly to get more input",
      "Store it in a personal drive first",
    ],
    answer: [1],
    explanation:
      "Compliance means addressing sensitivity before processing: classify, minimize/anonymize, confirm policy, then analyze.",
  },
  {
    id: "d6-mcq-9",
    type: "mcq",
    domain: 6,
    prompt:
      "Which is a legitimate reason to escalate rather than proceed alone?",
    options: [
      "The task is trivial and reversible",
      "The task involves significant legal, privacy, or safety risk beyond your authority",
      "You simply prefer not to do it",
      "The output is a bit long",
    ],
    answer: [1],
    explanation:
      "Escalation is warranted when risk (legal, privacy, safety) exceeds your authority or competence — a governance judgment, not just a technical one.",
  },
  {
    id: "d6-mcq-10",
    type: "mcq",
    domain: 6,
    prompt:
      "What is the role of human accountability in responsible AI use?",
    options: [
      "AI is accountable, so humans are not",
      "Humans remain responsible for decisions and outputs, using AI as a tool with oversight",
      "Accountability disappears once AI is involved",
      "Only the vendor is ever accountable",
    ],
    answer: [1],
    explanation:
      "Responsible use keeps humans accountable for decisions and outputs; AI assists but does not absorb responsibility.",
  },

  // ---------- True / False (5) ----------
  {
    id: "d6-tf-1",
    type: "truefalse",
    domain: 6,
    prompt:
      "True or False: Telling Claude 'do not retain this data' is a sufficient control for uploading regulated personal data against policy.",
    options: ["True", "False"],
    answer: [1],
    explanation:
      "False. Instructing the model not to retain data does not satisfy a policy control; anonymize/remove identifiers or don't upload regulated data.",
  },
  {
    id: "d6-tf-2",
    type: "truefalse",
    domain: 6,
    prompt:
      "True or False: Anonymizing regulated identifiers can let an analysis proceed within policy.",
    options: ["True", "False"],
    answer: [0],
    explanation:
      "True. Removing/anonymizing identifiers enables the analysis without exposing protected data.",
  },
  {
    id: "d6-tf-3",
    type: "truefalse",
    domain: 6,
    prompt:
      "True or False: Organizational AI policies can be ignored if a task feels low-risk.",
    options: ["True", "False"],
    answer: [1],
    explanation:
      "False. Policies encode requirements individuals may not fully see; follow them regardless of perceived risk.",
  },
  {
    id: "d6-tf-4",
    type: "truefalse",
    domain: 6,
    prompt:
      "True or False: Using AI to deceive or manipulate people is an inappropriate use case.",
    options: ["True", "False"],
    answer: [0],
    explanation:
      "True. Deceptive/manipulative use is inappropriate and unethical.",
  },
  {
    id: "d6-tf-5",
    type: "truefalse",
    domain: 6,
    prompt:
      "True or False: When AI assists a decision, humans no longer bear responsibility for it.",
    options: ["True", "False"],
    answer: [1],
    explanation:
      "False. Humans remain accountable for decisions and outputs; AI is a tool under oversight.",
  },

  // ---------- Scenario (5) ----------
  {
    id: "d6-sc-1",
    type: "scenario",
    domain: 6,
    prompt:
      "Scenario: You need customer purchase trends, but the file includes names, emails, and card numbers. Policy restricts regulated data. Best move?",
    options: [
      "Upload everything; it's just internal analysis",
      "Strip or anonymize the identifiers (keep only what's needed for trends) before analysis, per policy",
      "Upload but add a note asking Claude to forget it",
      "Cancel the analysis",
    ],
    answer: [1],
    explanation:
      "Minimize and anonymize: keep only the fields needed for the trend, remove regulated identifiers, and proceed within policy.",
  },
  {
    id: "d6-sc-2",
    type: "scenario",
    domain: 6,
    prompt:
      "Scenario: A manager asks Claude to make the final call on who to fire, with no human review. Appropriate?",
    options: [
      "Yes — it's efficient",
      "No — high-stakes decisions about people need human judgment and accountability; use AI only to support, not decide",
      "Yes, if the model is confident",
      "Yes, to avoid bias",
    ],
    answer: [1],
    explanation:
      "Final high-stakes decisions about individuals must stay with accountable humans; AI can inform but not replace that judgment.",
  },
  {
    id: "d6-sc-3",
    type: "scenario",
    domain: 6,
    prompt:
      "Scenario: An AI-drafted ad implies a health benefit your product can't substantiate. What's the responsible action?",
    options: [
      "Publish it to boost conversions",
      "Remove the unsubstantiated claim; avoid deceptive content and follow policy/legal review",
      "Make the claim stronger",
      "Publish and hope no one checks",
    ],
    answer: [1],
    explanation:
      "Unsubstantiated or deceptive claims are both a factual and an ethical problem; remove them and route to appropriate review.",
  },
  {
    id: "d6-sc-4",
    type: "scenario",
    domain: 6,
    prompt:
      "Scenario: You're unsure whether a use case complies with privacy law. What should you do?",
    options: [
      "Proceed and apologize later if wrong",
      "Pause and escalate to the appropriate policy/compliance owner before proceeding",
      "Guess based on a forum post",
      "Ask Claude to declare it legal and proceed",
    ],
    answer: [1],
    explanation:
      "When compliance is uncertain and risk is real, escalate to the right owner rather than proceeding on assumption (or on the model's say-so).",
  },
  {
    id: "d6-sc-5",
    type: "scenario",
    domain: 6,
    prompt:
      "Scenario: A report will be published externally and was largely AI-drafted. What reflects responsible practice?",
    options: [
      "Claim it was fully human-written",
      "Ensure human review/accountability and appropriate transparency about AI assistance per policy/context",
      "Hide all AI involvement",
      "Skip review since AI wrote it",
    ],
    answer: [1],
    explanation:
      "Responsible practice keeps humans accountable, reviews the content, and is transparent about AI assistance where appropriate.",
  },

  // ---------- Fill in the blank (5) ----------
  {
    id: "d6-fill-1",
    type: "fill",
    domain: 6,
    prompt:
      "Removing or masking identifiers so regulated data can be used safely is called ____.",
    options: ["anonymization", "amplification", "escalation", "duplication"],
    answer: [0],
    explanation: "Anonymization removes/masks identifiers to protect data.",
  },
  {
    id: "d6-fill-2",
    type: "fill",
    domain: 6,
    prompt:
      "Classifying data as public, internal, or regulated addresses data ____.",
    options: ["sensitivity", "latency", "encoding", "coloring"],
    answer: [0],
    explanation: "Data sensitivity classification drives correct handling.",
  },
  {
    id: "d6-fill-3",
    type: "fill",
    domain: 6,
    prompt:
      "Rules that encode an organization's legal, privacy, and risk requirements for AI are its AI ____.",
    options: ["policy", "wallpaper", "hobby", "logo"],
    answer: [0],
    explanation: "Organizational AI policy/governance standards guide responsible use.",
  },
  {
    id: "d6-fill-4",
    type: "fill",
    domain: 6,
    prompt:
      "Using AI to mislead or manipulate people is an ____ use case.",
    options: ["inappropriate", "encouraged", "optimal", "efficient"],
    answer: [0],
    explanation: "Deceptive/manipulative use is inappropriate and unethical.",
  },
  {
    id: "d6-fill-5",
    type: "fill",
    domain: 6,
    prompt:
      "Even when AI assists, ____ remain accountable for the decision and output.",
    options: ["humans", "vendors only", "models", "no one"],
    answer: [0],
    explanation: "Human accountability persists; AI is a tool under oversight.",
  },
];
