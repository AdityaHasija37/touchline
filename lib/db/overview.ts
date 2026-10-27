import "server-only";
import { createClient } from "@/lib/supabase/server";
import { listFixtures, type MatchSummary } from "@/lib/db/matches";
import type { Team } from "@/lib/db/teams";

export type SetupStep = { id: string; label: string; hint: string; done: boolean; href: string };

/**
 * What the team overview needs (UX-01/UX-02): the next fixture and its plan, a few counts, and
 * the getting-started path from an empty team to a first published briefing.
 */
export async function teamOverview(team: Team, activePlayers: number) {
  const supabase = await createClient();
  const [{ count: tactics }, fixtures] = await Promise.all([
    supabase.from("tactics").select("id", { count: "exact", head: true }).eq("team_id", team.id),
    listFixtures(team.id),
  ]);
  const all = [...fixtures.upcoming, ...fixtures.past];
  const next: MatchSummary | null = fixtures.upcoming[0] ?? null;
  const base = `/app/teams/${team.id}`;
  const planHref = next ? `/app/matches/${next.id}/plan` : `${base}/matches`;
  const lineupDone = all.some((m) => m.starters >= team.matchFormat);
  const published = all.filter((m) => m.live).length;

  const steps: SetupStep[] = [
    { id: "team", label: "Create your team", hint: "Name, format and colour", done: true, href: `${base}/settings` },
    {
      id: "squad",
      label: `Add ${team.matchFormat} or more players`,
      hint: activePlayers ? `${activePlayers} so far. Paste a list to add them all at once` : "Paste your squad list to add everyone at once",
      done: activePlayers >= team.matchFormat,
      href: `${base}/squad`,
    },
    { id: "tactic", label: "Draw your first shape", hint: "Start from a formation, then drag and draw", done: (tactics ?? 0) > 0, href: `${base}/tactics` },
    { id: "fixture", label: "Add your next fixture", hint: "Opponent, kickoff and venue", done: all.length > 0, href: `${base}/matches` },
    { id: "lineup", label: "Pick a full lineup", hint: "Put your starters on the pitch", done: lineupDone, href: planHref },
    { id: "publish", label: "Publish a briefing", hint: "Send players one link they can open on their phones", done: published > 0, href: planHref },
  ];

  return { next, steps, counts: { players: activePlayers, tactics: tactics ?? 0, fixtures: all.length, published } };
}
