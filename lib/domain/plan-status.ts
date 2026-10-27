/**
 * One status for a match plan, shown the same way on the dashboard, the fixtures list and the
 * plan itself, so a captain always knows where Saturday stands (UX audit UX-05).
 */
export type PlanStatus =
  | { kind: "draft"; label: string; detail: string }
  | { kind: "ready"; label: string; detail: string }
  | { kind: "live"; label: string; detail: string };

export function planStatus(input: { format: number; starters: number; includedSections: number; live: boolean }): PlanStatus {
  if (input.live) return { kind: "live", label: "Briefing live", detail: "Players can open it now" };
  const missing: string[] = [];
  if (input.starters < input.format) missing.push(`${input.starters}/${input.format} starters`);
  if (input.includedSections === 0) missing.push("no sections yet");
  if (missing.length) return { kind: "draft", label: "Draft", detail: missing.join(" · ") };
  return { kind: "ready", label: "Ready to publish", detail: "Lineup complete" };
}

/** "Kickoff in 3 days", "Kickoff in 5 hours", "Kickoff today", "Played". Client-side only (uses the clock). */
export function kickoffCountdown(kickoffAt: string, now = Date.now()): string {
  const ms = new Date(kickoffAt).getTime() - now;
  if (ms < -3 * 3600_000) return "Played";
  if (ms <= 0) return "Kicking off now";
  const hours = Math.floor(ms / 3600_000);
  if (hours < 1) return `Kickoff in ${Math.max(1, Math.round(ms / 60_000))} min`;
  if (hours < 24) return `Kickoff in ${hours} hour${hours === 1 ? "" : "s"}`;
  const days = Math.round(hours / 24);
  return `Kickoff in ${days} day${days === 1 ? "" : "s"}`;
}
