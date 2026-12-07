import type { Metadata } from "next";
import { PageHeader } from "@/components/app/page-header";
import { getTeam } from "@/lib/db/teams";
import { listTactics } from "@/lib/db/tactics";
import { formationsFor } from "@/lib/domain/formations";
import { TacticsLibrary } from "@/components/tactics/tactics-library";

export async function generateMetadata({ params }: PageProps<"/app/teams/[teamId]/tactics">): Promise<Metadata> {
  const team = await getTeam((await params).teamId);
  return { title: `Tactics · ${team.name} · Touchline` };
}

export default async function TacticsPage({ params }: PageProps<"/app/teams/[teamId]/tactics">) {
  const { teamId } = await params;
  const team = await getTeam(teamId);
  const tactics = await listTactics(teamId);
  return (
    <>
      <PageHeader eyebrow={team.name} title="Tactics" description="Your playbook. Draw a shape or a routine once, then drop it into any match plan." />
      <TacticsLibrary team={team} tactics={tactics} formations={formationsFor(team.matchFormat)} />
    </>
  );
}
