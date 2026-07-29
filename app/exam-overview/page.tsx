import { DOMAINS, EXAM_FACTS } from "@/lib/nav";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Callout } from "@/components/callout";
import { Mermaid } from "@/components/mermaid";
import { Card, CardContent } from "@/components/ui/card";

export const metadata = {
  title: "Exam Overview",
  description: "Format, blueprint, scoring, and policies for the CCAO-F exam.",
};

const facts: [string, string][] = [
  ["Credential", EXAM_FACTS.credential],
  ["Exam code", EXAM_FACTS.code],
  ["Number of items", `${EXAM_FACTS.items}`],
  ["Item format", "Multiple-choice and multiple-response (each item states how many to select)"],
  ["Time limit", `${EXAM_FACTS.timeLimitMinutes} minutes`],
  ["Delivery", "Proctored: online proctored and/or Pearson VUE test center"],
  ["Passing score", `${EXAM_FACTS.passingScore} on a ${EXAM_FACTS.scaleMin}–${EXAM_FACTS.scaleMax} scale`],
  ["Exam fee", `$${EXAM_FACTS.feeUSD} USD`],
  ["Validity", `${EXAM_FACTS.validityMonths} months from award date`],
  ["Result reporting", "Pass/fail with scaled score, plus percent-correct by domain"],
];

export default function ExamOverviewPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 md:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Exam Overview" }]} />
      <h1 className="text-3xl font-bold tracking-tight">Exam Overview</h1>
      <p className="mt-2 text-muted-foreground">
        Key facts from the official exam guide (v1.0, effective July 2026). This is a
        criterion-referenced exam: you pass by meeting a fixed standard, not by beating
        other candidates.
      </p>

      <h2 className="mt-8 text-xl font-semibold">Details at a glance</h2>
      <Card className="mt-3">
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <tbody className="[&>tr]:border-b [&>tr:last-child]:border-0">
              {facts.map(([k, v]) => (
                <tr key={k}>
                  <td className="w-48 py-3 pl-5 pr-4 font-medium">{k}</td>
                  <td className="py-3 pr-5 text-muted-foreground">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <h2 className="mt-10 text-xl font-semibold">Blueprint (domain weights)</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        The weights show the approximate proportion of scored items per domain.
      </p>
      <Card className="mt-3">
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left">
                <th className="py-3 pl-5">#</th>
                <th className="py-3">Domain</th>
                <th className="py-3 pr-5 text-right">Weight</th>
              </tr>
            </thead>
            <tbody className="[&>tr]:border-b [&>tr:last-child]:border-0">
              {DOMAINS.map((d) => (
                <tr key={d.id}>
                  <td className="py-3 pl-5">{d.number}</td>
                  <td className="py-3">{d.title}</td>
                  <td className="py-3 pr-5 text-right font-medium">{d.weight}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Mermaid
        caption="Relative exam weight of each domain"
        chart={`pie showData
  title Exam weight by domain
  "D1 Prompting" : 14
  "D2 Evaluation" : 21
  "D3 Model Selection" : 12
  "D4 Workflow" : 16
  "D5 Configuration" : 12
  "D6 Governance" : 15
  "D7 Troubleshooting" : 10`}
      />

      <h2 className="mt-10 text-xl font-semibold">Scoring</h2>
      <Callout type="important" title="How the cut score works">
        Scores are reported on a scaled range of 100–1000, and the cut score is{" "}
        <strong>720</strong>. Domain-level percentages on your report are informational —
        only the total scaled score determines pass/fail.
      </Callout>

      <h2 className="mt-8 text-xl font-semibold">Policies you should know</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 text-sm text-muted-foreground">
        <li>
          <strong>ID:</strong> valid, unexpired, government-issued photo ID; name must
          match registration exactly.
        </li>
        <li>
          <strong>Reschedule:</strong> free up to 24 hours before; changes within 24 hours
          forfeit the fee.
        </li>
        <li>
          <strong>Retakes:</strong> waiting periods of 14, 30, then 90 days; up to four
          attempts per rolling 12 months; fee applies each time.
        </li>
        <li>
          <strong>Conduct:</strong> proctored; no notes, phones, or second monitors; do
          not reproduce exam content (NDA applies).
        </li>
        <li>
          <strong>Recertification:</strong> valid 12 months; renew via a free,
          non-proctored assessment before it lapses.
        </li>
      </ul>

      <Callout type="exam-tip" title="Answer key insight from the sample questions">
        The official samples all reward the responsible, verification-first choice:
        validate citations against the source, match model to task, and anonymize
        regulated data before uploading. Expect this pattern throughout the exam.
      </Callout>
    </div>
  );
}
