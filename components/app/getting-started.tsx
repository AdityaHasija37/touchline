import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import type { SetupStep } from "@/lib/db/overview";
import { cn } from "@/lib/utils";

/**
 * The path from an empty team to a first briefing (UX-02). Shows progress, marks the next step,
 * and disappears once everything is done.
 */
export function GettingStarted({ steps, className }: { steps: SetupStep[]; className?: string }) {
  const done = steps.filter((s) => s.done).length;
  if (done === steps.length) return null;
  const nextId = steps.find((s) => !s.done)?.id;
  return (
    <section aria-labelledby="setup-heading" className={cn("rounded-2xl border bg-card p-5", className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="setup-heading" className="font-semibold">
          Get to your first briefing
        </h2>
        <p className="text-sm text-muted-foreground" data-testid="setup-progress">
          {done} of {steps.length} done
        </p>
      </div>
      <div
        className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted"
        role="progressbar"
        aria-label="Setup progress"
        aria-valuemin={0}
        aria-valuemax={steps.length}
        aria-valuenow={done}
      >
        <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${(done / steps.length) * 100}%` }} />
      </div>
      <ol className="mt-4 grid gap-1">
        {steps.map((s, i) => (
          <li key={s.id}>
            <Link
              href={s.href}
              aria-current={s.id === nextId ? "step" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-lg px-2 py-2 text-sm transition hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
                s.id === nextId && "bg-accent hover:bg-accent",
              )}
            >
              <span
                className={cn(
                  "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                  s.done ? "bg-primary text-primary-foreground" : "ring-1 ring-border",
                )}
              >
                {s.done ? <Check className="size-3.5" aria-hidden /> : i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className={cn("block font-medium", s.done && "text-muted-foreground line-through decoration-muted-foreground/40")}>{s.label}</span>
                {!s.done && <span className="block text-muted-foreground">{s.hint}</span>}
              </span>
              <span className="sr-only">{s.done ? "(done)" : s.id === nextId ? "(next step)" : ""}</span>
              {!s.done && <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden />}
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
