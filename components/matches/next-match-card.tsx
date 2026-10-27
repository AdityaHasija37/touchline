import Link from "next/link";
import { CalendarPlus, MapPin } from "lucide-react";
import { KickoffCountdown } from "@/components/app/kickoff-countdown";
import { buttonVariants } from "@/components/ui/button";
import type { MatchSummary } from "@/lib/db/matches";
import { planStatus } from "@/lib/domain/plan-status";
import { PlanStatusChip } from "./plan-status-chip";

/** Saturday, front and centre (UX-01): what's next, where the plan stands, and the one button to continue. */
export function NextMatchCard({ match, teamId }: { match: MatchSummary | null; teamId: string }) {
  if (!match) {
    return (
      <section aria-labelledby="next-heading" className="rounded-2xl border border-dashed bg-card p-6">
        <p className="text-sm font-semibold tracking-wide text-primary uppercase">Next match</p>
        <h2 id="next-heading" className="mt-1 text-xl font-semibold">
          No fixture yet
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">Add your next game to start planning the lineup and briefing.</p>
        <Link href={`/app/teams/${teamId}/matches`} className={buttonVariants({ className: "mt-4" })}>
          <CalendarPlus aria-hidden /> Add fixture
        </Link>
      </section>
    );
  }
  const status = planStatus({ format: match.format, starters: match.starters, includedSections: match.includedSections, live: match.live });
  const plan = `/app/matches/${match.id}/plan`;
  return (
    <section aria-labelledby="next-heading" className="rounded-2xl border bg-card p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold tracking-wide text-primary uppercase">Next match</p>
        <PlanStatusChip status={status} showDetail />
      </div>
      <h2 id="next-heading" className="mt-2 truncate text-2xl font-semibold tracking-tight">
        vs {match.opponentName}
      </h2>
      <p className="mt-1 text-muted-foreground">
        {match.kickoffLabel}
        <KickoffCountdown kickoffAt={match.kickoffAt} className="ml-2 font-medium text-foreground" />
      </p>
      {match.venue && (
        <p className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="size-3.5" aria-hidden /> {match.venue}
        </p>
      )}
      <div className="mt-5 flex flex-wrap gap-2">
        <Link href={plan} className={buttonVariants()}>
          {status.kind === "draft" ? "Continue the plan" : "Open the plan"}
        </Link>
        {match.planId && status.kind !== "draft" && (
          <Link href={`/app/plans/${match.planId}/publish`} className={buttonVariants({ variant: "outline" })}>
            {status.kind === "live" ? "Share or update briefing" : "Preview & publish"}
          </Link>
        )}
      </div>
    </section>
  );
}
