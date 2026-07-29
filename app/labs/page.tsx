import { getAllLabs } from "@/lib/content/aggregate";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Callout } from "@/components/callout";
import { LabList } from "@/components/lab-list";

export const metadata = {
  title: "Hands-on Labs",
  description: "Guided practical exercises for the CCAO-F certification.",
};

export default function LabsPage() {
  const labs = getAllLabs();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 md:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Hands-on Labs" }]} />
      <h1 className="text-3xl font-bold tracking-tight">Hands-on Labs</h1>
      <p className="mt-2 text-muted-foreground">
        Practice is the fastest way to internalize these skills. Each lab has a clear
        objective, difficulty, prerequisites, steps, expected output, and a revealable
        solution.
      </p>

      <div className="mt-6">
        {labs.length > 0 ? (
          <LabList labs={labs} />
        ) : (
          <Callout type="note">Labs will appear here as domains are published.</Callout>
        )}
      </div>
    </div>
  );
}
