import { getAllQuestions } from "@/lib/content/aggregate";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Callout } from "@/components/callout";
import { Quiz } from "@/components/quiz";

export const metadata = {
  title: "Practice Questions",
  description: "A mixed bank of practice questions for the CCAO-F exam.",
};

export default function PracticePage() {
  const questions = getAllQuestions();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 md:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Practice Questions" }]} />
      <h1 className="text-3xl font-bold tracking-tight">Practice Questions</h1>
      <p className="mt-2 text-muted-foreground">
        A mixed bank drawn from every published domain. Answers and explanations are
        revealed after you submit.
      </p>

      <div className="mt-6">
        {questions.length > 0 ? (
          <Quiz id="practice-all" title="Mixed Practice Set" questions={questions} />
        ) : (
          <Callout type="note">Questions will appear here as domains are published.</Callout>
        )}
      </div>
    </div>
  );
}
