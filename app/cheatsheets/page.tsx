import { Breadcrumbs } from "@/components/breadcrumbs";
import { Callout } from "@/components/callout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = {
  title: "Cheat Sheets",
  description: "One-page summaries, comparison tables, and mnemonics for the CCAO-F exam.",
};

export default function CheatSheetsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 md:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Cheat Sheets" }]} />
      <h1 className="text-3xl font-bold tracking-tight">Cheat Sheets</h1>
      <p className="mt-2 text-muted-foreground">
        Fast-revision references. Skim these the night before the exam.
      </p>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Exam-at-a-glance</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-2 text-sm sm:grid-cols-2">
          <Fact k="Items" v="60" />
          <Fact k="Time" v="120 minutes" />
          <Fact k="Pass" v="720 / 1000 (scaled)" />
          <Fact k="Fee" v="$99 USD" />
          <Fact k="Validity" v="12 months" />
          <Fact k="Format" v="MCQ + multiple-response" />
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Domain weights (memorize the order)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <tbody className="[&>tr]:border-b [&>tr:last-child]:border-0">
                <Row a="D2 Output Evaluation & Validation" b="21% — biggest" />
                <Row a="D4 Workflow Integration & Solution Design" b="16%" />
                <Row a="D6 Governance, Risk & Responsible Use" b="15%" />
                <Row a="D1 Prompting & Task Execution" b="14%" />
                <Row a="D3 Product & Model Selection" b="12%" />
                <Row a="D5 Configuration & Knowledge Management" b="12%" />
                <Row a="D7 Troubleshooting & Optimization" b="10% — smallest" />
              </tbody>
            </table>
          </div>
          <Callout type="remember" title="Mnemonic for weights (high → low)">
            “<strong>2</strong> <strong>4</strong>-<strong>6</strong> <strong>1</strong>{" "}
            <strong>2</strong> <strong>2</strong> ... <strong>0</strong>” → 21, 16, 15, 14,
            12, 12, 10. Evaluation (D2) is the single most important domain — nearly a
            quarter of the exam.
          </Callout>
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Model selection cheat table</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left">
                  <th className="py-2 pr-4">Model tier</th>
                  <th className="py-2 pr-4">Best for</th>
                  <th className="py-2">Trade-off</th>
                </tr>
              </thead>
              <tbody className="[&>tr]:border-b [&>tr:last-child]:border-0">
                <tr>
                  <td className="py-2 pr-4 font-medium">Haiku</td>
                  <td className="py-2 pr-4">High-volume, simple, fast tasks</td>
                  <td className="py-2">Lowest cost/latency, least deep reasoning</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4 font-medium">Sonnet</td>
                  <td className="py-2 pr-4">Balanced everyday work</td>
                  <td className="py-2">Good quality/speed/cost balance</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4 font-medium">Opus</td>
                  <td className="py-2 pr-4">Complex reasoning, hardest tasks</td>
                  <td className="py-2">Highest quality, highest cost/latency</td>
                </tr>
              </tbody>
            </table>
          </div>
          <Callout type="exam-tip" title="Rule of thumb">
            Match the model to the task. Do not default to the most capable model for
            everything — that wastes cost and latency budget.
          </Callout>
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Prompting mnemonic — R-T-C-F</CardTitle>
        </CardHeader>
        <CardContent className="text-sm">
          <ul className="list-disc space-y-1 pl-5">
            <li><strong>R</strong>ole — who Claude should act as</li>
            <li><strong>T</strong>ask — the single clear instruction</li>
            <li><strong>C</strong>ontext — the data and constraints</li>
            <li><strong>F</strong>ormat — the exact output shape</li>
          </ul>
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Responsible-use golden rules</CardTitle>
        </CardHeader>
        <CardContent className="text-sm">
          <ul className="list-disc space-y-1 pl-5">
            <li>Verify facts and citations against authoritative sources.</li>
            <li>Self-reported confidence is <em>not</em> proof of accuracy.</li>
            <li>Anonymize or remove regulated personal data before uploading.</li>
            <li>Follow organizational AI policy; escalate complex/technical work.</li>
            <li>Human review is required for high-stakes or compliance outputs.</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

function Fact({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between rounded-lg border px-3 py-2">
      <span className="text-muted-foreground">{k}</span>
      <span className="font-medium">{v}</span>
    </div>
  );
}

function Row({ a, b }: { a: string; b: string }) {
  return (
    <tr>
      <td className="py-2 pr-4">{a}</td>
      <td className="py-2 text-right font-medium">{b}</td>
    </tr>
  );
}
