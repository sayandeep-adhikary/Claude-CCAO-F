import type { Question } from "@/lib/types";

export const domain1Quiz: Question[] = [
  // ---------- Multiple choice (10) ----------
  {
    id: "d1-mcq-1",
    type: "mcq",
    domain: 1,
    prompt:
      "An associate needs a marketing email drafted. Which prompt is most likely to produce a usable first draft?",
    options: [
      "\"Write an email.\"",
      "\"Write a 120-word promotional email to existing customers announcing a 20% loyalty discount, friendly tone, one clear call-to-action button labelled 'Claim offer'.\"",
      "\"Make something good about our discount.\"",
      "\"Email. Discount. Customers.\"",
    ],
    answer: [1],
    explanation:
      "Effective prompts specify role/audience, task, length, tone, and the desired output format. Option B supplies audience (existing customers), task (announce discount), constraints (120 words), tone (friendly), and format (single CTA). Vague prompts (A, C, D) force Claude to guess and produce generic output.",
  },
  {
    id: "d1-mcq-2",
    type: "mcq",
    domain: 1,
    prompt:
      "What is the primary purpose of task decomposition when prompting Claude?",
    options: [
      "To make the prompt longer so it looks more professional",
      "To break a complex request into smaller, ordered sub-tasks that are easier to complete accurately",
      "To reduce the number of tokens Claude can read",
      "To prevent Claude from asking clarifying questions",
    ],
    answer: [1],
    explanation:
      "Decomposition splits a large, ambiguous task into discrete steps (e.g., outline → draft → refine). Each step is easier to reason about and validate, which improves accuracy and makes errors easier to localize.",
  },
  {
    id: "d1-mcq-3",
    type: "mcq",
    domain: 1,
    prompt:
      "Which element is NOT typically part of a well-structured prompt?",
    options: [
      "Clear task/instruction",
      "Relevant context or input data",
      "The exact server hardware Claude runs on",
      "Desired output format and constraints",
    ],
    answer: [2],
    explanation:
      "Prompt structure focuses on instruction, context, examples, and output format. Infrastructure details such as server hardware are irrelevant to the model and belong to the platform, not your prompt.",
  },
  {
    id: "d1-mcq-4",
    type: "mcq",
    domain: 1,
    prompt:
      "An associate is brainstorming campaign ideas and wants breadth of options. Which prompting strategy best fits a brainstorming task?",
    options: [
      "Ask for a single 'correct' answer with strict constraints",
      "Ask for a diverse list of distinct ideas, then iterate to expand promising ones",
      "Provide no context so Claude is unbiased",
      "Require Claude to cite academic sources for each idea",
    ],
    answer: [1],
    explanation:
      "Brainstorming favours divergent output: request many distinct options, then converge by iterating on the best. Rigid single-answer constraints suppress the breadth that brainstorming needs.",
  },
  {
    id: "d1-mcq-5",
    type: "mcq",
    domain: 1,
    prompt:
      "Providing one or two worked examples of the input-and-desired-output inside a prompt is known as what?",
    options: [
      "Zero-shot prompting",
      "Few-shot prompting",
      "Fine-tuning",
      "Chain-of-custody prompting",
    ],
    answer: [1],
    explanation:
      "Few-shot prompting includes example input/output pairs to demonstrate the desired pattern. Zero-shot gives instructions with no examples; fine-tuning changes model weights (not a prompting technique).",
  },
  {
    id: "d1-mcq-6",
    type: "mcq",
    domain: 1,
    prompt:
      "A first draft from Claude is close but too formal. What is the most efficient next step?",
    options: [
      "Start a brand-new chat and re-explain everything from scratch",
      "Iterate: give targeted feedback such as 'make the tone warmer and cut jargon' in the same conversation",
      "Accept it as-is because rewriting wastes tokens",
      "Switch to a different AI product entirely",
    ],
    answer: [1],
    explanation:
      "Iteration in the same conversation preserves context and lets you refine with specific, targeted feedback. Restarting discards useful context; accepting an off-target draft fails the quality goal.",
  },
  {
    id: "d1-mcq-7",
    type: "mcq",
    domain: 1,
    prompt:
      "Which prompt best applies role prompting for a financial summary?",
    options: [
      "\"You are a CFO. Summarize this quarterly report for the board in 5 bullet points, highlighting risks.\"",
      "\"Summarize.\"",
      "\"Pretend you know finance and do your best.\"",
      "\"Give me numbers.\"",
    ],
    answer: [0],
    explanation:
      "Assigning a clear role ('You are a CFO'), audience (the board), format (5 bullets), and focus (risks) primes Claude to adopt the right perspective and produce targeted, structured output.",
  },
  {
    id: "d1-mcq-8",
    type: "mcq",
    domain: 1,
    prompt:
      "When a task has multiple dependent stages, what ordering technique improves reliability?",
    options: [
      "Ask Claude to do everything in one sentence to save time",
      "Ask Claude to think step by step and complete stages in sequence",
      "Randomize the order of the steps",
      "Hide the goal so Claude is not biased",
    ],
    answer: [1],
    explanation:
      "Sequential, step-by-step reasoning (a decomposition technique) lets each stage build on the previous one, reducing skipped steps and logical gaps.",
  },
  {
    id: "d1-mcq-9",
    type: "mcq",
    domain: 1,
    prompt:
      "Which of these most improves reproducibility of an output format across many runs?",
    options: [
      "Describing the format vaguely",
      "Providing an explicit output template or schema to fill in",
      "Asking Claude to 'be creative with the layout'",
      "Omitting any format instructions",
    ],
    answer: [1],
    explanation:
      "A concrete template or schema (e.g., a table with named columns, or a JSON shape) constrains the structure so outputs are consistent and easy to consume downstream.",
  },
  {
    id: "d1-mcq-10",
    type: "mcq",
    domain: 1,
    prompt:
      "An analysis prompt keeps returning shallow answers. Which change is most likely to deepen the analysis?",
    options: [
      "Remove all context to keep it short",
      "Ask Claude to consider specific dimensions (e.g., cost, risk, timeline) and justify each conclusion",
      "Tell Claude to answer faster",
      "Increase the font size of the prompt",
    ],
    answer: [1],
    explanation:
      "Naming the dimensions to analyze and requiring justification guides Claude toward structured, evidence-backed reasoning instead of a generic summary.",
  },

  // ---------- True / False (5) ----------
  {
    id: "d1-tf-1",
    type: "truefalse",
    domain: 1,
    prompt:
      "True or False: Adding relevant context and constraints to a prompt generally improves output quality.",
    options: ["True", "False"],
    answer: [0],
    explanation:
      "True. Context and constraints reduce ambiguity and steer Claude toward the intended answer, format, and tone.",
  },
  {
    id: "d1-tf-2",
    type: "truefalse",
    domain: 1,
    prompt:
      "True or False: Iterating on a prompt within the same conversation is usually less effective than starting over each time.",
    options: ["True", "False"],
    answer: [1],
    explanation:
      "False. Iterating preserves accumulated context, so targeted refinements are typically more efficient than restarting.",
  },
  {
    id: "d1-tf-3",
    type: "truefalse",
    domain: 1,
    prompt:
      "True or False: The same prompting strategy is optimal for drafting, analysis, research, and brainstorming.",
    options: ["True", "False"],
    answer: [1],
    explanation:
      "False. Strategy should adapt to task type — e.g., divergent lists for brainstorming, structured dimensions for analysis, source-grounded prompts for research.",
  },
  {
    id: "d1-tf-4",
    type: "truefalse",
    domain: 1,
    prompt:
      "True or False: Few-shot prompting means retraining the model on your data.",
    options: ["True", "False"],
    answer: [1],
    explanation:
      "False. Few-shot prompting only places examples in the prompt; it does not change model weights. Retraining is fine-tuning.",
  },
  {
    id: "d1-tf-5",
    type: "truefalse",
    domain: 1,
    prompt:
      "True or False: Decomposing a complex task can make it easier to validate each part of the output.",
    options: ["True", "False"],
    answer: [0],
    explanation:
      "True. Smaller sub-tasks produce discrete, checkable outputs, so errors are easier to spot and correct.",
  },

  // ---------- Scenario (5) ----------
  {
    id: "d1-sc-1",
    type: "scenario",
    domain: 1,
    prompt:
      "Scenario: An operations lead asks Claude to 'improve our onboarding' and gets a vague answer. What is the best next prompt?",
    options: [
      "Repeat the exact same prompt again",
      "Provide the current onboarding steps, the goal (reduce time-to-productivity), constraints, and ask for prioritized, specific improvements",
      "Ask Claude to guess the company's processes",
      "Give up and do it manually",
    ],
    answer: [1],
    explanation:
      "Supplying the current process, an explicit goal, and constraints turns a vague request into a well-scoped task, producing concrete, prioritized recommendations.",
  },
  {
    id: "d1-sc-2",
    type: "scenario",
    domain: 1,
    prompt:
      "Scenario: A marketer needs 15 subject-line variations for A/B testing. Which prompt design is best?",
    options: [
      "\"Write a subject line.\"",
      "\"Generate 15 distinct subject lines under 50 characters for [audience], varying tone (urgent, playful, benefit-led); list them numbered.\"",
      "\"Write emails.\"",
      "\"Be creative.\"",
    ],
    answer: [1],
    explanation:
      "This brainstorming task benefits from an explicit count, length constraint, audience, tone variation, and a numbered format — maximizing usable diversity.",
  },
  {
    id: "d1-sc-3",
    type: "scenario",
    domain: 1,
    prompt:
      "Scenario: A project manager needs a 3-page requirements doc from scattered notes. Which approach best uses decomposition?",
    options: [
      "Paste all notes and ask for the final document in one shot with no structure",
      "Step 1: extract and group requirements; Step 2: draft section outline; Step 3: expand each section; Step 4: review for gaps",
      "Ask Claude to invent requirements",
      "Ask for a one-line summary only",
    ],
    answer: [1],
    explanation:
      "Breaking the work into extract → outline → expand → review lets each stage build on validated prior output, yielding a more complete and organized document.",
  },
  {
    id: "d1-sc-4",
    type: "scenario",
    domain: 1,
    prompt:
      "Scenario: A researcher wants a balanced comparison of two vendors. Which prompt reduces one-sided output?",
    options: [
      "\"Tell me vendor A is better.\"",
      "\"Compare vendor A and B across price, support, and integration; list pros and cons for each and note where evidence is uncertain.\"",
      "\"Pick a winner, no explanation.\"",
      "\"Only list vendor A's strengths.\"",
    ],
    answer: [1],
    explanation:
      "Requesting explicit comparison dimensions, pros and cons for both, and flags for uncertainty guides Claude toward a balanced, decision-useful analysis.",
  },
  {
    id: "d1-sc-5",
    type: "scenario",
    domain: 1,
    prompt:
      "Scenario: An associate's summarization prompt keeps omitting key figures. What refinement helps most?",
    options: [
      "Tell Claude to 'try harder'",
      "Explicitly instruct: 'Preserve all monetary figures and dates verbatim in the summary'",
      "Shorten the source text randomly",
      "Ask for a longer summary with no other change",
    ],
    answer: [1],
    explanation:
      "Naming exactly what must be retained (figures, dates) constrains the summary to keep critical details, addressing the specific failure mode directly.",
  },

  // ---------- Fill in the blank (5) ----------
  {
    id: "d1-fill-1",
    type: "fill",
    domain: 1,
    prompt:
      "Breaking a complex request into smaller ordered sub-tasks is called task ____.",
    options: ["compression", "decomposition", "encryption", "randomization"],
    answer: [1],
    explanation:
      "Task decomposition structures complex requests into manageable, sequential steps.",
  },
  {
    id: "d1-fill-2",
    type: "fill",
    domain: 1,
    prompt:
      "Including example input/output pairs in a prompt is known as ____ prompting.",
    options: ["zero-shot", "few-shot", "cold-start", "batch"],
    answer: [1],
    explanation: "Few-shot prompting demonstrates the pattern with examples.",
  },
  {
    id: "d1-fill-3",
    type: "fill",
    domain: 1,
    prompt:
      "Assigning Claude a persona such as 'You are a CFO' is called ____ prompting.",
    options: ["role", "silent", "reverse", "null"],
    answer: [0],
    explanation:
      "Role prompting primes the model to adopt a relevant perspective and expertise.",
  },
  {
    id: "d1-fill-4",
    type: "fill",
    domain: 1,
    prompt:
      "Refining a prompt based on the previous response to improve quality is called ____.",
    options: ["iteration", "termination", "duplication", "compression"],
    answer: [0],
    explanation:
      "Iteration is the cycle of prompt → evaluate → refine that raises output quality.",
  },
  {
    id: "d1-fill-5",
    type: "fill",
    domain: 1,
    prompt:
      "Prompting with instructions but no examples is called ____ prompting.",
    options: ["few-shot", "zero-shot", "multi-shot", "role"],
    answer: [1],
    explanation:
      "Zero-shot prompting relies on instructions alone, without example pairs.",
  },
];
