"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft, GraduationCap, Menu, PanelLeft } from "lucide-react";

import { cn } from "@/lib/utils";
import { Sidebar } from "@/components/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { SearchDialog } from "@/components/search-dialog";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const STORAGE_KEY = "ccao-f-sidebar-collapsed";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [hydrated, setHydrated] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    try {
      setCollapsed(localStorage.getItem(STORAGE_KEY) === "1");
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  const toggleCollapsed = () => {
    setCollapsed((c) => {
      const next = !c;
      try {
        localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  // Close the mobile drawer on route change.
  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock body scroll while the mobile drawer is open.
  React.useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <div className="min-h-screen">
      {/* Top bar */}
      <header className="sticky top-0 z-40 h-16 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-16 items-center gap-2 px-3 sm:px-4">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label="Open navigation"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>

          <Link href="/" className="flex items-center gap-2.5 font-semibold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <GraduationCap className="h-5 w-5" />
            </span>
            <span className="hidden font-serif text-lg sm:inline">CCAO-F Study Hub</span>
          </Link>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <SearchDialog />
            <ThemeToggle />
            <Button asChild size="sm" className="hidden md:inline-flex">
              <Link href="/domains/prompting-and-task-execution">Start learning</Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Desktop sidebar */}
        <aside
          className={cn(
            "sticky top-16 z-30 hidden h-[calc(100vh-4rem)] shrink-0 border-r bg-background/60 transition-[width] duration-200 ease-out lg:block",
            collapsed ? "w-[76px]" : "w-[272px]"
          )}
        >
          <div className="scrollbar-thin h-full overflow-y-auto overflow-x-hidden">
            <Sidebar collapsed={hydrated && collapsed} />
          </div>

          {/* Edge collapse / expand toggle */}
          <TooltipProvider delayDuration={0}>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={toggleCollapsed}
                  aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                  className="absolute -right-3 top-5 flex h-6 w-6 items-center justify-center rounded-full border bg-card text-muted-foreground shadow-soft transition-colors hover:bg-accent hover:text-foreground"
                >
                  <ChevronLeft
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-200",
                      collapsed && "rotate-180"
                    )}
                  />
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">
                {collapsed ? "Expand" : "Collapse"}
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </aside>

        {/* Main content */}
        <main className="min-w-0 flex-1">
          {children}
          <footer className="mt-8 border-t px-4 py-6 text-center text-xs text-muted-foreground md:px-8">
            <p>
              An independent study aid for the Claude Certified Associate – Foundations
              (CCAO-F) exam. Not affiliated with or endorsed by Anthropic.
            </p>
            <p className="mt-1.5">
              Crafted by{" "}
              <a
                href="https://www.linkedin.com/in/sayandeep-adhikary/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground/80 underline-offset-4 transition-colors hover:text-primary hover:underline"
              >
                Sayandeep Adhikary
              </a>
            </p>
          </footer>
        </main>
      </div>

      {/* Mobile drawer (kept mounted to preserve scroll position) */}
      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden",
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        )}
        aria-hidden={!mobileOpen}
      >
        <div
          onClick={() => setMobileOpen(false)}
          className={cn(
            "absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-200",
            mobileOpen ? "opacity-100" : "opacity-0"
          )}
        />
        <div
          className={cn(
            "absolute left-0 top-0 flex h-full w-[280px] max-w-[85%] flex-col border-r bg-background shadow-soft-lg transition-transform duration-200 ease-out",
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <div className="flex h-16 items-center gap-2.5 border-b px-4">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <GraduationCap className="h-5 w-5" />
            </span>
            <span className="font-serif text-lg">CCAO-F Study Hub</span>
            <Button
              variant="ghost"
              size="icon"
              className="ml-auto"
              aria-label="Close navigation"
              onClick={() => setMobileOpen(false)}
            >
              <PanelLeft className="h-5 w-5" />
            </Button>
          </div>
          <div className="scrollbar-thin flex-1 overflow-y-auto">
            <Sidebar collapsed={false} onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      </div>
    </div>
  );
}
