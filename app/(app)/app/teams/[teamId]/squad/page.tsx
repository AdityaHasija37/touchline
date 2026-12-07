import type { Metadata } from "next";
import { PageHeader } from "@/components/app/page-header";
import { SquadManager } from "@/components/teams/squad-manager";
import { getTeam, listPlayers } from "@/lib/db/teams";

export async function generateMetadata({ params }: PageProps<"/app/teams/[teamId]/squad">): Promise<Metadata> {
  const team = await getTeam((await params).teamId);
  return { title: `Squad · ${team.name} · Touchline` };
}

export default async function SquadPage({ params }: PageProps<"/app/teams/[teamId]/squad">) {
  const { teamId } = await params;
  const team = await getTeam(teamId);
  const players = await listPlayers(teamId);
  return (
    <>
      <PageHeader eyebrow={team.name} title="Squad" description="Everyone you can pick from. Positions decide where Touchline suggests each player." />
      <SquadManager teamId={team.id} matchFormat={team.matchFormat} players={players} />
    </>
  );
}
