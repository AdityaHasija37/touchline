import type { PlanStatus } from "@/lib/domain/plan-status";
import { cn } from "@/lib/utils";

/** The one way plan status is shown everywhere (UX-05). Colour is never the only signal: the label says it. */
export function PlanStatusChip({ status, showDetail = false, className }: { status: PlanStatus; showDetail?: boolean; className?: string }) {
  return (
    <span
      data-status={status.kind}
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        status.kind === "live" && "bg-primary text-primary-foreground",
        status.kind === "ready" && "bg-accent text-accent-foreground ring-1 ring-primary/30",
        status.kind === "draft" && "bg-muted text-muted-foreground",
        className,
      )}
    >
      <span aria-hidden className={cn("size-1.5 rounded-full", status.kind === "live" ? "bg-primary-foreground" : status.kind === "ready" ? "bg-primary" : "bg-muted-foreground/60")} />
      {status.label}
      {showDetail && <span className="font-normal opacity-80">· {status.detail}</span>}
    </span>
  );
}
