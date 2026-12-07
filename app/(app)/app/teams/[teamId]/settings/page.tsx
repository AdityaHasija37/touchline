import type { Metadata } from "next";
import { PageHeader } from "@/components/app/page-header";
import { TeamForm } from "@/components/teams/team-form";
import { DeleteTeam } from "@/components/teams/delete-team";
import { getTeam, listPlayers } from "@/lib/db/teams";
import { deleteTeam, updateTeam } from "../../actions";

export async function generateMetadata({
  params,
}: PageProps<"/app/teams/[teamId]/settings">): Promise<Metadata> {
  const team = await getTeam((await params).teamId);
  return { title: `Settings · ${team.name} · Touchline` };
}

/** Team details and the danger zone, moved off the overview (UX-01). */
export default async function TeamSettingsPage({
  params,
}: PageProps<"/app/teams/[teamId]/settings">) {
  const { teamId } = await params;
  const team = await getTeam(teamId);
  const players = await listPlayers(teamId);
  return (
    <>
      <PageHeader eyebrow={team.name} title="Settings" />
      <div className="grid max-w-3xl gap-6">
        <section
          aria-labelledby="settings-heading"
          className="surface min-w-0 p-5 sm:p-8"
        >
          <h2 id="settings-heading" className="mb-6 text-lg font-semibold">
            Team details
          </h2>
          <TeamForm
            action={updateTeam.bind(null, team.id)}
            defaults={team}
            submitLabel="Save changes"
            pendingLabel="Saving…"
            formatWarning="Changing format won't alter any briefing you've already published."
          />
        </section>
        <DeleteTeam
          teamName={team.name}
          playerCount={players.length}
          action={deleteTeam.bind(null, team.id)}
        />
      </div>
    </>
  );
}
