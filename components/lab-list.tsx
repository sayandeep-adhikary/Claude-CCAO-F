"use client";

import * as React from "react";
import { Clock, Eye, EyeOff, ListChecks, Signal } from "lucide-react";

import type { Lab } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const difficultyVariant: Record<Lab["difficulty"], "success" | "warning" | "destructive"> = {
  Beginner: "success",
  Intermediate: "warning",
  Advanced: "destructive",
};

export function LabList({ labs }: { labs: Lab[] }) {
  return (
    <div className="space-y-5">
      {labs.map((lab) => (
        <LabCard key={lab.id} lab={lab} />
      ))}
    </div>
  );
}

function LabCard({ lab }: { lab: Lab }) {
  const [showSolution, setShowSolution] = React.useState(false);

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={difficultyVariant[lab.difficulty]}>
            <Signal className="mr-1 h-3 w-3" />
            {lab.difficulty}
          </Badge>
          <Badge variant="secondary">
            <Clock className="mr-1 h-3 w-3" />
            {lab.estimatedTime}
          </Badge>
        </div>
        <CardTitle className="mt-2 text-lg">{lab.title}</CardTitle>
        <p className="text-sm text-muted-foreground">{lab.objective}</p>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div>
          <p className="mb-1 font-semibold">Prerequisites</p>
          <ul className="list-disc pl-5 text-muted-foreground">
            {lab.prerequisites.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-1 flex items-center gap-1.5 font-semibold">
            <ListChecks className="h-4 w-4" /> Steps
          </p>
          <ol className="list-decimal space-y-1 pl-5">
            {lab.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </div>
        <div className="rounded-lg border bg-muted/40 p-3">
          <p className="mb-1 font-semibold">Expected output</p>
          <p className="text-muted-foreground">{lab.expectedOutput}</p>
        </div>
        <div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowSolution((s) => !s)}
          >
            {showSolution ? (
              <>
                <EyeOff className="h-4 w-4" /> Hide solution
              </>
            ) : (
              <>
                <Eye className="h-4 w-4" /> Reveal solution
              </>
            )}
          </Button>
          {showSolution && (
            <div className="mt-3 rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3">
              <p className="mb-1 font-semibold text-emerald-600">Solution</p>
              <p>{lab.solution}</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
