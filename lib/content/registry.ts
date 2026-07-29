import type { DomainModule } from "@/lib/types";
import { DOMAINS } from "@/lib/nav";
import { domain1 } from "@/content/domains/domain-1";
import { domain2 } from "@/content/domains/domain-2";
import { domain3 } from "@/content/domains/domain-3";
import { domain4 } from "@/content/domains/domain-4";
import { domain5 } from "@/content/domains/domain-5";
import { domain6 } from "@/content/domains/domain-6";
import { domain7 } from "@/content/domains/domain-7";

const MODULES: Partial<Record<string, DomainModule>> = {
  "prompting-and-task-execution": domain1,
  "output-evaluation-and-validation": domain2,
  "product-and-model-selection": domain3,
  "workflow-integration-and-solution-design": domain4,
  "configuration-and-knowledge-management": domain5,
  "governance-risk-and-responsible-use": domain6,
  "troubleshooting-and-optimization": domain7,
};

export function getDomainModule(slug: string): DomainModule | undefined {
  return MODULES[slug];
}

export function isDomainReady(slug: string): boolean {
  return Boolean(MODULES[slug]);
}

export function getAllReadyModules(): DomainModule[] {
  return DOMAINS.map((d) => MODULES[d.slug]).filter(
    (m): m is DomainModule => Boolean(m)
  );
}
