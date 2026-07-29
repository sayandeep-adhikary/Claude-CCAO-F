import { Breadcrumbs } from "@/components/breadcrumbs";
import { Callout } from "@/components/callout";
import { MockExamsBrowser } from "@/components/mock-exams-browser";

export const metadata = {
  title: "Mock Exams",
  description: "Five timed, full-length mock exams that mirror the CCAO-F certification.",
};

export default function MockExamsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 md:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Mock Exams" }]} />
      <h1 className="text-3xl font-bold tracking-tight">Mock Exams</h1>
      <p className="mt-2 text-muted-foreground">
        Five full, timed practice exams that mirror the real certification: weighted across
        all seven domains, with a scaled-score estimate and weak-topic analysis after each.
      </p>

      <Callout type="exam-tip" title="Real exam format">
        60 items · 120 minutes · scaled score 100–1000 · pass at 720. Multiple-choice and
        multiple-response items; each item states how many answers to select.
      </Callout>

      <div className="mt-6">
        <MockExamsBrowser />
      </div>
    </div>
  );
}
