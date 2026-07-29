"use client";

import * as React from "react";
import { ArrowLeft, Clock, ListChecks } from "lucide-react";

import { getMockExams } from "@/lib/content/mock-exams";
import { Callout } from "@/components/callout";
import { MockExamRunner } from "@/components/mock-exam-runner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function MockExamsBrowser() {
  const exams = React.useMemo(() => getMockExams(), []);
  const [activeId, setActiveId] = React.useState<string | null>(null);
  const active = exams.find((e) => e.id === activeId);

  if (exams.length === 0 || exams[0].questions.length === 0) {
    return <Callout type="note">Mock exams unlock as domains are published.</Callout>;
  }

  if (active) {
    return (
      <div>
        <Button
          variant="ghost"
          size="sm"
          className="mb-4"
          onClick={() => setActiveId(null)}
        >
          <ArrowLeft className="h-4 w-4" /> All mock exams
        </Button>
        <MockExamRunner
          key={active.id}
          id={active.id}
          title={active.title}
          durationMinutes={active.durationMinutes}
          questions={active.questions}
        />
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {exams.map((exam, i) => (
        <Card key={exam.id}>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Badge>Mock {i + 1}</Badge>
              <Badge variant="secondary">
                <ListChecks className="mr-1 h-3 w-3" />
                {exam.questions.length} Q
              </Badge>
              <Badge variant="secondary">
                <Clock className="mr-1 h-3 w-3" />
                {exam.durationMinutes}m
              </Badge>
            </div>
            <CardTitle className="mt-2 text-lg">{exam.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-sm text-muted-foreground">{exam.description}</p>
            <Button size="sm" onClick={() => setActiveId(exam.id)}>
              Start {exam.title}
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
