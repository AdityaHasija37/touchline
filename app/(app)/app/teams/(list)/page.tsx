import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Plus, Users } from "lucide-react";
import { EmptyState } from "@/components/app/empty-state";
import { PageHeader } from "@/components/app/page-header";
import { buttonVariants } from "@/components/ui/button";
import { formatLabel } from "@/lib/domain/format";
import { listTeams } from "@/lib/db/teams";
import { requireUser } from "@/lib/auth/session";
import { nextMatches, type MatchSummary } from "@/lib/db/matches";
import { PlanStatusChip } from "@/components/matches/plan-status-chip";
import { planStatus } from "@/lib/domain/plan-status";

export const metadata: Metadata = { title: "Your teams · Touchline" };

const statusOf = (m: MatchSummary) => planStatus({ format: m.format, starters: m.starters, includedSections: m.includedSections, live: m.live });

export default async function TeamsPage({ searchParams }: PageProps<"/app/teams">) {
  const [user, teams, params] = await Promise.all([requireUser(), listTeams(), searchParams]);
  // A new demo visitor goes straight to the team, where the tour is.
  if (user.isDemo && params.welcome === "demo" && teams.length === 1) redirect(`/app/teams/${teams[0].id}?welcome=demo`);
  const next = await nextMatches(teams.map((t) => t.id));

  if (teams.length === 0) {
    return (
      <>
        <PageHeader title="Your teams" />
        <EmptyState
          icon={<Users className="size-10" aria-hidden />}
          title="Set up your first team"
          description="Five steps to Saturday: create the team, paste your squad, draw a shape, add the fixture, publish a briefing. The getting-started list on your team page walks you through it."
          action={
            <Link href="/app/teams/new" className={buttonVariants({ size: "lg" })}>
              <Plus aria-hidden /> Create a team
            </Link>
          }
        />
      </>
    );
  }

  return (
    <>
      <PageHeader
        eyebrow="Touchline"
        title="Your teams"
        actions={
          <Link href="/app/teams/new" className={buttonVariants()}>
            <Plus aria-hidden /> New team
          </Link>
        }
      />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {teams.map((t) => (
          <li key={t.id} className="min-w-0">
            <Link
              href={`/app/teams/${t.id}`}
              className="group flex h-full flex-col surface p-5 shadow-xs transition hover:border-primary/40 hover:shadow-sm focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <div className="flex items-center gap-3">
                <span aria-hidden className="size-9 shrink-0 rounded-lg ring-1 ring-black/10" style={{ backgroundColor: t.primaryColor }} />
                <div className="min-w-0">
                  <h2 className="truncate font-semibold group-hover:text-primary">{t.name}</h2>
                  <p className="text-sm text-muted-foreground">{formatLabel(t.matchFormat)}</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                {t.activePlayers === 0 ? "No players yet" : `${t.activePlayers} player${t.activePlayers === 1 ? "" : "s"}`}
              </p>
              {next[t.id] ? (
                <div className="mt-1 grid gap-2">
                  <p className="truncate text-sm">
                    <span className="text-muted-foreground">Next: </span>vs {next[t.id].opponentName} · {next[t.id].kickoffShortLabel}
                  </p>
                  <PlanStatusChip
                    className="self-start"
                    showDetail={statusOf(next[t.id]).kind === "draft"}
                    status={statusOf(next[t.id])}
                  />
                </div>
              ) : (
                <p className="mt-1 text-sm text-muted-foreground">No upcoming fixture</p>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
