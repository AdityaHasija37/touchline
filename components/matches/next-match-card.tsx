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
      <section aria-labelledby="next-heading" className="rounded-2xl border-2 border-dashed bg-card p-6">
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
  const steps = [
    { label: "Lineup", done: match.starters >= match.format, note: `${Math.min(match.starters, match.format)}/${match.format}` },
    { label: "Briefing", done: match.includedSections > 0, note: `${match.includedSections} section${match.includedSections === 1 ? "" : "s"}` },
    { label: "Shared", done: match.live, note: match.live ? "Live" : "Not yet" },
  ];
  return (
    <section aria-labelledby="next-heading" className="relative overflow-hidden rounded-2xl bg-sidebar p-6 text-sidebar-foreground shadow-[var(--shadow-card)] sm:p-7">
      {/* Pitch stripes and a halfway line: decoration only. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07] [background:repeating-linear-gradient(90deg,#fff_0_48px,transparent_48px_96px)]" />
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full border-2 border-white/10" />
      <div className="relative">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold tracking-[0.12em] text-sidebar-primary uppercase">Next match</p>
          <PlanStatusChip status={status} showDetail />
        </div>
        <h2 id="next-heading" className="mt-3 truncate font-[family-name:var(--font-barlow)] text-4xl font-bold uppercase sm:text-5xl">
          vs {match.opponentName}
        </h2>
        <p className="mt-2 text-sidebar-foreground/80">
          {match.kickoffLabel}
          <KickoffCountdown kickoffAt={match.kickoffAt} className="ml-2 rounded-full bg-white/10 px-2 py-0.5 text-sm font-semibold text-sidebar-foreground" />
        </p>
        {match.venue && (
          <p className="mt-1 flex items-center gap-1 text-sm text-sidebar-foreground/70">
            <MapPin className="size-3.5" aria-hidden /> {match.venue}
          </p>
        )}
        <ol aria-label="Plan progress" className="mt-6 grid grid-cols-3 gap-2">
          {steps.map((st) => (
            <li key={st.label} className="rounded-xl bg-white/6 px-3 py-2.5 ring-1 ring-white/10">
              <span className="flex items-center gap-1.5 text-xs text-sidebar-foreground/70">
                <span aria-hidden className={st.done ? "size-1.5 rounded-full bg-sidebar-primary" : "size-1.5 rounded-full bg-white/30"} />
                {st.label}
              </span>
              <span className="mt-0.5 block text-sm font-semibold">{st.note}</span>
              <span className="sr-only">{st.done ? "(done)" : "(to do)"}</span>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link href={plan} className={buttonVariants({ className: "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90" })}>
            {status.kind === "draft" ? "Continue the plan" : "Open the plan"}
          </Link>
          {match.planId && status.kind !== "draft" && (
            <Link href={`/app/plans/${match.planId}/publish`} className={buttonVariants({ variant: "outline", className: "border-white/25 bg-transparent text-sidebar-foreground hover:bg-white/10 hover:text-sidebar-foreground" })}>
              {status.kind === "live" ? "Share or update briefing" : "Preview & publish"}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
