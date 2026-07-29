import { ExternalLink } from "lucide-react";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { Callout } from "@/components/callout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = {
  title: "Resources",
  description: "Official Anthropic documentation and study resources for the CCAO-F exam.",
};

const groups = [
  {
    title: "Official Anthropic documentation",
    links: [
      { label: "Claude documentation home", href: "https://docs.anthropic.com" },
      { label: "Prompt engineering overview", href: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview" },
      { label: "Models overview (Haiku, Sonnet, Opus)", href: "https://docs.anthropic.com/en/docs/about-claude/models" },
      { label: "Claude.ai help center", href: "https://support.anthropic.com" },
    ],
  },
  {
    title: "Certification & registration",
    links: [
      { label: "Anthropic Partner Academy", href: "https://www.anthropic.com" },
      { label: "Pearson VUE — Anthropic", href: "https://www.pearsonvue.com/us/en/anthropic.html" },
      { label: "Pearson VUE accommodations", href: "https://www.pearsonvue.com/us/en/test-takers/accommodations.html" },
    ],
  },
  {
    title: "Responsible AI",
    links: [
      { label: "Anthropic usage policies", href: "https://www.anthropic.com/legal/aup" },
      { label: "Anthropic transparency & safety", href: "https://www.anthropic.com/safety" },
    ],
  },
];

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 md:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Resources" }]} />
      <h1 className="text-3xl font-bold tracking-tight">Resources</h1>
      <p className="mt-2 text-muted-foreground">
        Curated links to official documentation. Always prefer Anthropic&apos;s own docs
        for the most current feature details.
      </p>

      <Callout type="note" title="Verify before you rely">
        Product features evolve. If this course and the official docs ever disagree, the
        official Anthropic documentation is authoritative.
      </Callout>

      <div className="mt-6 space-y-5">
        {groups.map((g) => (
          <Card key={g.title}>
            <CardHeader>
              <CardTitle className="text-lg">{g.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-primary hover:underline"
                    >
                      {l.label} <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
