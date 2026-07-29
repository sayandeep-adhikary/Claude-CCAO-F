import * as React from "react";
import {
  AlertTriangle,
  BookMarked,
  Info,
  Lightbulb,
  MessageCircleQuestion,
  Sparkles,
  XCircle,
} from "lucide-react";

import { cn } from "@/lib/utils";

type CalloutType =
  | "important"
  | "exam-tip"
  | "remember"
  | "mistake"
  | "interview"
  | "note";

const config: Record<
  CalloutType,
  { label: string; icon: React.ComponentType<{ className?: string }>; className: string; iconClass: string }
> = {
  important: {
    label: "Important",
    icon: Info,
    className: "border-blue-500/30 bg-blue-500/5",
    iconClass: "text-blue-500",
  },
  "exam-tip": {
    label: "Exam Tip",
    icon: Sparkles,
    className: "border-primary/30 bg-primary/5",
    iconClass: "text-primary",
  },
  remember: {
    label: "Remember",
    icon: BookMarked,
    className: "border-emerald-500/30 bg-emerald-500/5",
    iconClass: "text-emerald-500",
  },
  mistake: {
    label: "Common Mistake",
    icon: XCircle,
    className: "border-destructive/30 bg-destructive/5",
    iconClass: "text-destructive",
  },
  interview: {
    label: "Interview Tip",
    icon: MessageCircleQuestion,
    className: "border-purple-500/30 bg-purple-500/5",
    iconClass: "text-purple-500",
  },
  note: {
    label: "Note",
    icon: Lightbulb,
    className: "border-amber-500/30 bg-amber-500/5",
    iconClass: "text-amber-500",
  },
};

export function Callout({
  type = "note",
  title,
  children,
}: {
  type?: CalloutType;
  title?: string;
  children: React.ReactNode;
}) {
  const c = config[type] ?? config.note;
  const Icon = c.icon;
  return (
    <div className={cn("my-5 rounded-xl border p-4", c.className)}>
      <div className="flex items-center gap-2 font-semibold">
        <Icon className={cn("h-4 w-4", c.iconClass)} />
        <span>{title ?? c.label}</span>
      </div>
      <div className="mt-2 text-sm leading-relaxed text-foreground/90 [&>p]:mb-2 [&>p:last-child]:mb-0">
        {children}
      </div>
    </div>
  );
}

export { AlertTriangle };
