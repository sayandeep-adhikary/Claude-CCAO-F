import type { DomainModule } from "@/lib/types";
import { DOMAINS } from "@/lib/nav";
import { Domain3Content } from "./content";
import { domain3Quiz } from "./quiz";
import { domain3Flashcards } from "./flashcards";
import { domain3Labs } from "./labs";

const meta = DOMAINS.find((d) => d.slug === "product-and-model-selection")!;

export const domain3: DomainModule = {
  meta,
  Content: Domain3Content,
  quiz: domain3Quiz,
  flashcards: domain3Flashcards,
  labs: domain3Labs,
  revisionNotes: [
    "Golden rule: match the model to the task — don't default to the top model.",
    "Tiers: Haiku = fast/cheap (simple, high-volume); Sonnet = balanced; Opus = deepest reasoning (complex, high-stakes, low-volume, costliest).",
    "Memory hook H→S→O = cheap → capable.",
    "Product features: Chat (quick), Project (shared instructions + knowledge for recurring work), Research (broad multi-source synthesis), Artifact (reusable editable docs/code).",
    "Context window = max text (tokens) the model can consider at once; it is finite.",
    "Manage context: Restart (fresh chat), Summarize (carry essentials), or Persist (Project).",
    "Tiered routing: cheap tier for trivial steps, capable tier for hard reasoning steps.",
    "Output surfaces: inline (short), artifact (reusable docs), structured data (for other systems).",
    "Domain 3 is 12% of the exam.",
  ],
};
