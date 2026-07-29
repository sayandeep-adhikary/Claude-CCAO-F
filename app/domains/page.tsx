import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { DOMAINS } from "@/lib/nav";
import { isDomainReady } from "@/lib/content/registry";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = {
  title: "Exam Domains",
  description: "All seven domains of the Claude Certified Associate – Foundations exam.",
};

export default function DomainsIndexPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 md:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Domains" }]} />
      <h1 className="text-3xl font-bold tracking-tight">Exam Domains</h1>
      <p className="mt-2 text-muted-foreground">
        The CCAO-F exam is organized into seven weighted domains. Study them in order —
        each builds on the last.
      </p>

      <div className="mt-6 space-y-4">
        {DOMAINS.map((d) => {
          const ready = isDomainReady(d.slug);
          return (
            <Card key={d.id}>
              <CardHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline">Domain {d.number}</Badge>
                  <Badge variant="secondary">{d.weight}% weight</Badge>
                  <Badge variant={ready ? "success" : "secondary"}>
                    {ready ? "Available" : "Coming soon"}
                  </Badge>
                </div>
                <CardTitle className="mt-2">{d.title}</CardTitle>
                <CardDescription>{d.summary}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="mb-3 text-sm font-medium">Objectives</p>
                <ul className="mb-4 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                  {d.objectives.map((o, i) => (
                    <li key={i}>{o}</li>
                  ))}
                </ul>
                <Button asChild size="sm" variant={ready ? "default" : "outline"}>
                  <Link href={`/domains/${d.slug}`}>
                    {ready ? "Study now" : "Preview"} <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
