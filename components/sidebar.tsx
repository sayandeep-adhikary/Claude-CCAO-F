"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  BookMarked,
  Boxes,
  CheckCircle2,
  ClipboardList,
  FlaskConical,
  Home,
  Layers,
  LibraryBig,
  ListChecks,
  Map as MapIcon,
  MessageSquare,
  ScrollText,
  Settings2,
  ShieldCheck,
  Timer,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import { SITE_NAV } from "@/lib/nav";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const ICONS: Record<string, LucideIcon> = {
  "/": Home,
  "/roadmap": MapIcon,
  "/exam-overview": ClipboardList,
  "/domains/prompting-and-task-execution": MessageSquare,
  "/domains/output-evaluation-and-validation": CheckCircle2,
  "/domains/product-and-model-selection": Boxes,
  "/domains/workflow-integration-and-solution-design": Workflow,
  "/domains/configuration-and-knowledge-management": Settings2,
  "/domains/governance-risk-and-responsible-use": ShieldCheck,
  "/domains/troubleshooting-and-optimization": Wrench,
  "/labs": FlaskConical,
  "/practice": ListChecks,
  "/mock-exams": Timer,
  "/flashcards": Layers,
  "/cheatsheets": ScrollText,
  "/glossary": LibraryBig,
  "/resources": BookMarked,
  "/progress": BarChart3,
};

export function Sidebar({
  collapsed = false,
  onNavigate,
}: {
  collapsed?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <TooltipProvider delayDuration={0}>
      <nav
        className={cn(
          "flex flex-col gap-1 py-4",
          collapsed ? "items-center px-2" : "px-3"
        )}
        aria-label="Primary"
      >
        {SITE_NAV.map((group, gi) => (
          <div key={group.title} className={cn("w-full", gi > 0 && "mt-2")}>
            {collapsed ? (
              gi > 0 && <div className="mx-auto my-2 h-px w-8 bg-border" />
            ) : (
              <p className="px-3 pb-1.5 pt-3 text-[0.7rem] font-semibold uppercase tracking-wider text-muted-foreground">
                {group.title}
              </p>
            )}

            <ul className={cn("flex flex-col gap-0.5", collapsed && "items-center")}>
              {group.items?.map((item) => {
                const active = pathname === item.href;
                const Icon = ICONS[item.href] ?? ListChecks;

                const link = (
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative flex items-center rounded-lg text-sm transition-colors duration-150",
                      collapsed
                        ? "h-11 w-11 justify-center"
                        : "min-h-11 gap-3 px-3 py-2",
                      active
                        ? "bg-accent font-medium text-accent-foreground"
                        : "text-foreground-secondary hover:bg-accent/60 hover:text-foreground"
                    )}
                  >
                    {!collapsed && active && (
                      <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-primary" />
                    )}
                    <Icon
                      className={cn(
                        "h-[18px] w-[18px] shrink-0",
                        active ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                      )}
                    />
                    {!collapsed && <span className="leading-snug">{item.title}</span>}
                  </Link>
                );

                return (
                  <li key={item.href} className="w-full">
                    {collapsed ? (
                      <Tooltip>
                        <TooltipTrigger asChild>{link}</TooltipTrigger>
                        <TooltipContent side="right">{item.title}</TooltipContent>
                      </Tooltip>
                    ) : (
                      link
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </TooltipProvider>
  );
}
