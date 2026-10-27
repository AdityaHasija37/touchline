import { describe, expect, it } from "vitest";
import { parseSquad } from "@/lib/domain/squad-paste";

describe("paste a squad list (UX-03)", () => {
  it("reads numbers, names and positions in any order", () => {
    const rows = parseSquad(["9 Lee Novak FWD", "Sam Okafor, 1, goalkeeper", "#4 Jo Lindqvist (CB)", "- Dani Ruiz mid/def", "Toni Walsh"].join("\n"));
    expect(rows.map(({ name, shirtNumber, preferredPositions }) => ({ name, shirtNumber, preferredPositions }))).toEqual([
      { name: "Lee Novak", shirtNumber: 9, preferredPositions: ["FWD"] },
      { name: "Sam Okafor", shirtNumber: 1, preferredPositions: ["GK"] },
      { name: "Jo Lindqvist", shirtNumber: 4, preferredPositions: ["DEF"] },
      { name: "Dani Ruiz", shirtNumber: null, preferredPositions: ["MID", "DEF"] },
      { name: "Toni Walsh", shirtNumber: null, preferredPositions: [] },
    ]);
  });

  it("treats list numbering as numbering, not shirt numbers, and skips blank lines", () => {
    const rows = parseSquad("1. Sam Okafor\n\n2) Alex Moreno 2\n   \n");
    expect(rows.map((r) => [r.name, r.shirtNumber])).toEqual([["Sam Okafor", null], ["Alex Moreno", 2]]);
  });

  it("keeps accented and non-Latin names intact", () => {
    expect(parseSquad("7 Łukasz Żółć\nΓιώργος Παπαδόπουλος mid")[1]).toMatchObject({ name: "Γιώργος Παπαδόπουλος", preferredPositions: ["MID"] });
    expect(parseSquad("7 Łukasz Żółć")[0].name).toBe("Łukasz Żółć");
  });

  it("flags lines it can't turn into a player", () => {
    expect(parseSquad("10 FWD")[0].error).toBe("No name found");
    expect(parseSquad("x".repeat(61))[0].error).toMatch(/over 60/);
  });
});
