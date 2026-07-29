import type { DomainModule } from "@/lib/types";
import { DOMAINS } from "@/lib/nav";
import { Domain1Content } from "./content";
import { domain1Quiz } from "./quiz";
import { domain1Flashcards } from "./flashcards";
import { domain1Labs } from "./labs";

const meta = DOMAINS.find((d) => d.slug === "prompting-and-task-execution")!;

export const domain1: DomainModule = {
  meta,
  Content: Domain1Content,
  quiz: domain1Quiz,
  flashcards: domain1Flashcards,
  labs: domain1Labs,
  revisionNotes: [
    "A prompt = Role + Task + Context + Format (R-T-C-F). Missing pieces cause generic output.",
    "Task decomposition = split complex work into ordered, checkable steps (extract → outline → expand → review).",
    "Zero-shot = instructions only; few-shot = include example input/output pairs.",
    "Role prompting assigns a persona to prime tone and expertise.",
    "Iterate in the same conversation with targeted feedback; don't restart.",
    "Match strategy to task type: brainstorming = divergent; analysis = named dimensions + justification; research = source-grounded + flag uncertainty; drafting = audience/tone/length/format + iterate.",
    "For reproducible structure, give an explicit template/schema, not a vague description.",
    "To keep key details, tell Claude exactly what to preserve verbatim.",
    "Domain 1 is 14% of the exam.",
  ],
};
