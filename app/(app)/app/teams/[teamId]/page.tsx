import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, LayoutTemplate, Link2, Users } from "lucide-react";
import { DemoTour } from "@/components/app/demo-tour";
import { GettingStarted } from "@/components/app/getting-started";
import { PageHeader } from "@/components/app/page-header";
import { requireUser } from "@/lib/auth/session";
import { formatLabel } from "@/lib/domain/format";
import { NextMatchCard } from "@/components/matches/next-match-card";
import { teamOverview } from "@/lib/db/overview";
import { getTeam, listPlayers } from "@/lib/db/teams";

export async function generateMetadata({ params }: PageProps<"/app/teams/[teamId]">): Promise<Metadata> {
  const team = await getTeam((await params).teamId);
  return { title: `${team.name} · Touchline` };
}

/**
 * The team's home (UX-01): the next match and where its plan stands, the path to a first
 * briefing for new teams, and the squad, tactics and briefings at a glance. Settings moved to
 * their own tab.
 */
export default async function TeamOverviewPage({ params }: PageProps<"/app/teams/[teamId]">) {
  const { teamId } = await params;
  const [team, players, user] = await Promise.all([getTeam(teamId), listPlayers(teamId), requireUser()]);
  const active = players.filter((p) => !p.archivedAt).length;
  const { next, steps, counts } = await teamOverview(team, active);
  const base = `/app/teams/${team.id}`;
  const short = Math.max(0, team.matchFormat - active);

  const stats = [
    { href: `${base}/squad`, icon: Users, label: "Squad", value: counts.players, note: short ? `${short} short of a full ${team.matchFormat}` : `Enough for a full ${team.matchFormat}` },
    { href: `${base}/tactics`, icon: LayoutTemplate, label: "Tactics", value: counts.tactics, note: counts.tactics ? "Reusable for any match" : "None drawn yet" },
    { href: `${base}/matches`, icon: Link2, label: "Briefings live", value: counts.published, note: `${counts.fixtures} fixture${counts.fixtures === 1 ? "" : "s"} in total` },
  ];

  return (
    <>
    <PageHeader eyebrow={`Team home · ${formatLabel(team.matchFormat)}`} title={team.name} />
    {user.isDemo && <DemoTour teamId={team.id} matchId={next?.id} />}
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="grid min-w-0 content-start gap-6">
        <NextMatchCard match={next} teamId={team.id} />
        <GettingStarted steps={steps} />
      </div>
      <aside aria-label="At a glance" className="grid min-w-0 content-start gap-3">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="group surface flex items-center gap-4 p-4 transition hover:border-primary/40 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-primary">
              <s.icon className="size-5" aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm text-muted-foreground">{s.label}</span>
              <span className="scoreline block text-3xl">{s.value}</span>
              <span className="block truncate text-xs text-muted-foreground">{s.note}</span>
            </span>
            <ChevronRight className="size-4 text-muted-foreground group-hover:text-foreground" aria-hidden />
          </Link>
        ))}
      </aside>
    </div>
    </>
  );
}
