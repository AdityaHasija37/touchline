import "server-only";
import { randomBytes } from "node:crypto";
import { createDemoProvisioningClient } from "@/lib/supabase/admin";
import { clientKey } from "@/lib/share/token";
import { zonedTimeToUtc } from "@/lib/domain/time";
import { PLAYBOOK, buildPlaybookBoard } from "./playbook";

export function demoEnabled(): boolean {
  return process.env.DEMO_ENABLED !== "false";
}

const SQUAD: [name: string, number: number, positions: string[]][] = [
  ["Sam Okafor", 1, ["GK"]],
  ["Alex Moreno", 2, ["DEF"]],
  ["Jo Lindqvist", 4, ["DEF"]],
  ["Riley Chen", 5, ["DEF", "MID"]],
  ["Max Adeyemi", 8, ["MID"]],
  ["Kai Brennan", 10, ["MID", "FWD"]],
  ["Lee Novak", 9, ["FWD"]],
  ["Dani Ruiz", 14, ["MID"]],
  ["Toni Walsh", 17, ["FWD"]],
];

/** Next Saturday's date in London, as YYYY-MM-DD. */
function nextSaturday(): string {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + ((6 - d.getUTCDay() + 7) % 7 || 7));
  return d.toISOString().slice(0, 10);
}

/**
 * Creates a private, pre-filled sandbox account (DEC-48): a 7v7 team, squad, a nine-board playbook
 * and a fixture whose plan is one click from publishing. Returns credentials for an immediate
 * sign-in; they're never shown to anyone. Sandboxes are deleted after 24 hours.
 */
export async function provisionDemo(ip: string): Promise<{ status: "ok"; email: string; password: string } | { status: "busy" }> {
  const db = createDemoProvisioningClient();
  const { data: allowed } = await db.rpc("claim_demo_slot", { p_client_hash: clientKey(ip) });
  if (!allowed) return { status: "busy" };
  // Opportunistic expiry, no cron needed: delete sandboxes older than 24 h via the Auth admin API
  // (deleting the user cascades to all of its data and links).
  const { data: expired } = await db.rpc("expired_demo_accounts", { p_limit: 20 });
  for (const id of (expired as string[] | null) ?? []) await db.auth.admin.deleteUser(id);

  const email = `demo-${randomBytes(6).toString("hex")}@demo.touchline.invalid`;
  const password = randomBytes(24).toString("base64url");
  const { data: created, error } = await db.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { display_name: "Demo Captain", demo: true },
  });
  if (error || !created.user) return { status: "busy" };
  const owner = created.user.id;
  await db.from("demo_accounts").insert({ user_id: owner });

  try {
    const { data: team } = await db.from("teams").insert({ owner_id: owner, name: "Sunday Rovers", match_format: 7, primary_color: "#2f7d4f" }).select("id").single();
    const teamId = team!.id;
    const { data: players } = await db
      .from("players")
      .insert(SQUAD.map(([name, shirt_number, preferred_positions]) => ({ team_id: teamId, name, shirt_number, preferred_positions })))
      .select("id, name, shirt_number");
    const byName = new Map(players!.map((p) => [p.name, p]));

    // The playbook (lib/demo/playbook.ts): nine boards linked to the squad, so the library shows
    // what the editor is for, not a single example.
    const { data: tactics } = await db
      .from("tactics")
      .insert(PLAYBOOK.map((t, i) => ({ team_id: teamId, name: t.name, category: t.category, format: 7, board_json: buildPlaybookBoard(t, byName), updated_at: new Date(Date.now() - i * 60_000).toISOString() })))
      .select("id, name");
    const tacticId = (key: string) => tactics!.find((t) => t.name === PLAYBOOK.find((p) => p.key === key)!.name)!.id;
    const order = PLAYBOOK[0].order;

    const { data: match } = await db
      .from("matches")
      .insert({
        team_id: teamId,
        opponent_name: "Riverside Dynamos",
        kickoff_at: zonedTimeToUtc(nextSaturday(), "14:00", "Europe/London").toISOString(),
        kickoff_tz: "Europe/London",
        venue: "Hackney Marshes, pitch 7",
        match_format: 7,
      })
      .select("id")
      .single();
    const id = (n: string) => byName.get(n)!.id;
    const { data: plan } = await db
      .from("match_plans")
      .insert({
        match_id: match!.id,
        objective: "Win the second balls in midfield",
        formation_id: "7-231",
        // Enhancement 4: takers and marking jobs.
        set_pieces: {
          captain: id("Max Adeyemi"),
          penalties: id("Kai Brennan"),
          freeKicks: id("Kai Brennan"),
          cornersLeft: id("Riley Chen"),
          cornersRight: id("Lee Novak"),
          marking: [
            { playerId: id("Jo Lindqvist"), target: "Their #9" },
            { playerId: id("Alex Moreno"), target: "Near post" },
          ],
        },
        // Enhancement 5: rolling subs so everyone plays at least half of 60 minutes.
        sub_plan: {
          matchLength: 60,
          subs: [
            { minute: 20, outId: id("Lee Novak"), inId: id("Toni Walsh") },
            { minute: 30, outId: id("Riley Chen"), inId: id("Dani Ruiz") },
            { minute: 40, outId: id("Kai Brennan"), inId: id("Lee Novak") },
          ],
        },
      })
      .select("id")
      .single();
    // Matches the 2-3-1 slots (GK, LB, RB, LM, CM, RM, ST). Lee, a forward, on the right shows an amber "can cover" fit.
    const roles: [position: string, role: string, duty: string, instruction: string | null][] = [
      ["GK", "sweeper_keeper", "support", "Play short to the full-backs"],
      ["LB", "full_back", "support", null],
      ["RB", "full_back", "defend", "Stay home when Lee goes forward"],
      ["LM", "wide_midfielder", "support", null],
      ["CM", "box_to_box", "support", "Win the second ball, then play forward quickly"],
      ["RM", "inverted_winger", "attack", null],
      ["ST", "pressing_forward", "attack", "First defender: press their centre-backs"],
    ];
    await db.from("lineup_assignments").insert([
      ...order.map((n, i) => ({
        plan_id: plan!.id,
        player_id: id(n),
        role: "starter",
        formation_slot: i + 1,
        position_label: roles[i][0],
        player_role: roles[i][1],
        duty: roles[i][2],
        instruction: roles[i][3],
      })),
      ...["Dani Ruiz", "Toni Walsh"].map((n) => ({ plan_id: plan!.id, player_id: id(n), role: "bench" })),
    ]);
    await db.from("plan_sections").insert([
      {
        plan_id: plan!.id,
        section_type: "board",
        title: "Our press",
        tactic_id: tacticId("press"),
        sort_order: 0,
        content_json: { phase: "out_of_possession", notes: "Show them inside, then trap on the touchline. 5 and 9 tuck in when they have it wide.", privateNotes: "Riley comes off at half time if booked. Players never see this." },
      },
      {
        plan_id: plan!.id,
        section_type: "notes",
        title: "Attacking corners",
        sort_order: 1,
        content_json: { phase: "set_pieces", notes: "Near-post run from 4 on every corner. Everyone else attacks the back post.", privateNotes: "" },
      },
      {
        plan_id: plan!.id,
        section_type: "board",
        title: "Defending corners",
        tactic_id: tacticId("corner-defend"),
        sort_order: 2,
        content_json: { phase: "set_pieces", notes: "Alex takes the near post. Jo and Max pick up their two biggest. Kai stays on halfway.", privateNotes: "" },
      },
      {
        plan_id: plan!.id,
        section_type: "reminders",
        title: "Final reminders",
        sort_order: 3,
        content_json: { phase: "general", notes: "Talk early.\nWin the first header.\nShake hands after, whatever the score.", privateNotes: "" },
      },
    ]);
  } catch {
    // An empty sandbox is still usable; the visitor can build from scratch.
  }
  return { status: "ok", email, password };
}
