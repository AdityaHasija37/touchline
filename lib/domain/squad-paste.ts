import type { Position } from "@/lib/validation/player";

/**
 * Paste a squad list (UX-03). Captains already have the squad somewhere: a WhatsApp message,
 * a spreadsheet, the league site. One player per line, in whatever order people naturally write:
 *   "9 Lee Novak FWD", "Lee Novak, 9, striker", "#1 Sam Okafor (GK)", "- Dani Ruiz mid/def"
 */
export type PastedPlayer = { line: number; name: string; shirtNumber: number | null; preferredPositions: Position[]; error?: string };

const WORDS: Record<string, Position> = {
  gk: "GK", goalkeeper: "GK", keeper: "GK", goalie: "GK",
  def: "DEF", defender: "DEF", defence: "DEF", defense: "DEF", cb: "DEF", lb: "DEF", rb: "DEF", fb: "DEF", fullback: "DEF", "full-back": "DEF", wb: "DEF",
  mid: "MID", midfielder: "MID", midfield: "MID", cm: "MID", dm: "MID", am: "MID", cdm: "MID", cam: "MID", lm: "MID", rm: "MID",
  fwd: "FWD", forward: "FWD", striker: "FWD", st: "FWD", cf: "FWD", winger: "FWD", lw: "FWD", rw: "FWD", attacker: "FWD",
};

export const MAX_PASTE = 40;

export function parseSquad(text: string): PastedPlayer[] {
  const out: PastedPlayer[] = [];
  text.split(/\r?\n/).forEach((raw, i) => {
    // Drop list bullets and "1." / "1)" numbering; keep "1 Sam" (that's a shirt number).
    const line = raw.replace(/^\s*(?:[-•*·]|\d{1,2}[.)])\s+/, "").trim();
    if (!line) return;
    let shirtNumber: number | null = null;
    const positions = new Set<Position>();
    const nameParts: string[] = [];
    for (const token of line.split(/[\s,;\t|/()[\]]+/).filter(Boolean)) {
      const t = token.toLowerCase().replace(/[.:]$/, "");
      const num = /^#?(\d{1,2})$/.exec(t);
      if (num && shirtNumber === null) {
        shirtNumber = Number(num[1]);
        continue;
      }
      if (WORDS[t]) {
        positions.add(WORDS[t]);
        continue;
      }
      if (t === "-" || t === "–") continue;
      nameParts.push(token);
    }
    const name = nameParts.join(" ").trim();
    const entry: PastedPlayer = { line: i + 1, name, shirtNumber, preferredPositions: [...positions] };
    if (!name) entry.error = "No name found";
    else if (name.length > 60) entry.error = "Name is over 60 characters";
    out.push(entry);
  });
  return out;
}
