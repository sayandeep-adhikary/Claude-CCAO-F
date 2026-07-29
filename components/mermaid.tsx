"use client";

import * as React from "react";
import { useTheme } from "next-themes";

let mermaidPromise: Promise<typeof import("mermaid").default> | null = null;

function loadMermaid() {
  if (!mermaidPromise) {
    mermaidPromise = import("mermaid").then((m) => m.default);
  }
  return mermaidPromise;
}

let counter = 0;

export function Mermaid({ chart, caption }: { chart: string; caption?: string }) {
  const { resolvedTheme } = useTheme();
  const ref = React.useRef<HTMLDivElement>(null);
  const [svg, setSvg] = React.useState<string>("");
  const [id] = React.useState(() => `mermaid-${counter++}`);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    let active = true;
    loadMermaid().then((mermaid) => {
      mermaid.initialize({
        startOnLoad: false,
        theme: resolvedTheme === "dark" ? "dark" : "default",
        securityLevel: "strict",
        fontFamily: "inherit",
      });
      mermaid
        .render(id, chart)
        .then(({ svg }) => {
          if (active) {
            setSvg(svg);
            setError(null);
          }
        })
        .catch((err) => {
          if (active) setError(String(err?.message ?? err));
        });
    });
    return () => {
      active = false;
    };
  }, [chart, resolvedTheme, id]);

  return (
    <figure className="my-6">
      <div className="overflow-x-auto rounded-xl border bg-card p-4">
        {error ? (
          <pre className="text-xs text-destructive">{error}</pre>
        ) : (
          <div
            ref={ref}
            className="mermaid-diagram flex justify-center"
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        )}
      </div>
      {caption && (
        <figcaption className="mt-2 text-center text-sm text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
