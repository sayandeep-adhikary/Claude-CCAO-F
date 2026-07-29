import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { DOMAINS } from "@/lib/nav";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Callout } from "@/components/callout";
import { Mermaid } from "@/components/mermaid";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Study Roadmap",
  description: "A structured 4-week study plan for the CCAO-F certification.",
};

const weeks = [
  {
    week: "Week 1",
    focus: "Foundations of interaction",
    domains: [1, 3],
    goal: "Learn to prompt well and pick the right product/model.",
  },
  {
    week: "Week 2",
    focus: "Quality & trust",
    domains: [2, 7],
    goal: "Evaluate outputs, catch hallucinations, and troubleshoot.",
  },
  {
    week: "Week 3",
    focus: "Building & configuring",
    domains: [4, 5],
    goal: "Design workflows and configure Projects and knowledge.",
  },
  {
    week: "Week 4",
    focus: "Responsibility & review",
    domains: [6],
    goal: "Master governance, then run mock exams and revise weak areas.",
  },
];

export default function RoadmapPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 md:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Study Roadmap" }]} />
      <h1 className="text-3xl font-bold tracking-tight">Study Roadmap</h1>
      <p className="mt-2 text-muted-foreground">
        A suggested four-week plan. Adjust the pace to your schedule — the order groups
        related domains so concepts reinforce each other.
      </p>

      <Callout type="exam-tip" title="Estimated study time">
        Plan for roughly <strong>15–25 hours</strong> total: about 3–5 hours per week over
        four weeks, including labs, quizzes, and two full mock exams in the final days.
      </Callout>

      <Mermaid
        caption="Recommended learning path through the seven domains"
        chart={`flowchart LR
  W1[Week 1<br/>Prompting + Model Selection] --> W2[Week 2<br/>Evaluation + Troubleshooting]
  W2 --> W3[Week 3<br/>Workflow + Configuration]
  W3 --> W4[Week 4<br/>Governance + Mock exams]
  W4 --> EXAM((Exam day))`}
      />

      <div className="mt-8 space-y-4">
        {weeks.map((w) => (
          <Card key={w.week}>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Badge>{w.week}</Badge>
                <CardTitle className="text-lg">{w.focus}</CardTitle>
              </div>
              <p className="text-sm text-muted-foreground">{w.goal}</p>
            </CardHeader>
            <CardContent className="grid gap-2 sm:grid-cols-2">
              {w.domains.map((n) => {
                const d = DOMAINS.find((x) => x.number === n)!;
                return (
                  <Button
                    key={n}
                    asChild
                    variant="outline"
                    size="sm"
                    className="h-auto w-full justify-between whitespace-normal py-2 text-left"
                  >
                    <Link href={`/domains/${d.slug}`}>
                      <span>
                        D{n}: {d.title}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                );
              })}
            </CardContent>
          </Card>
        ))}
      </div>

      <Callout type="remember" title="Final week checklist">
        <ul className="list-disc pl-4">
          <li>Score 80%+ on every domain knowledge check.</li>
          <li>Complete at least two full mock exams under timed conditions.</li>
          <li>Re-read the cheat sheets and drill weak-topic flashcards.</li>
          <li>Review the sample questions and exam-day rules.</li>
        </ul>
      </Callout>
    </div>
  );
}
