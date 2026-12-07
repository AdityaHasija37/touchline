import { describe, expect, it } from "vitest";
import { PLAYBOOK, buildPlaybookBoard } from "@/lib/demo/playbook";
import { boardSchema, TACTIC_CATEGORIES } from "@/lib/validation/board";

const NAMES = ["Sam Okafor", "Alex Moreno", "Jo Lindqvist", "Riley Chen", "Max Adeyemi", "Kai Brennan", "Lee Novak", "Dani Ruiz", "Toni Walsh"];
const squad = new Map(NAMES.map((n, i) => [n, { id: `6f1e2d3c-4b5a-4987-8a6b-5c4d3e2f1a${String(i).padStart(2, "0")}`, shirt_number: i + 1 }]));

describe("demo playbook", () => {
  it.each(PLAYBOOK.map((p) => [p.name, p] as const))("%s builds a valid 7v7 board linked to the squad", (_, entry) => {
    const board = buildPlaybookBoard(entry, squad);
    const parsed = boardSchema.safeParse(board);
    expect(parsed.success, JSON.stringify(parsed.error?.issues)).toBe(true);
    const home = board.objects.filter((o) => o.kind === "player" && o.team === "home");
    expect(home).toHaveLength(7);
    expect(home.every((o) => o.kind === "player" && o.playerId)).toBe(true);
  });

  it("has unique names and covers shape, attacking, defending and set pieces", () => {
    expect(new Set(PLAYBOOK.map((p) => p.name)).size).toBe(PLAYBOOK.length);
    expect(new Set(PLAYBOOK.map((p) => p.key)).size).toBe(PLAYBOOK.length);
    const cats = new Set(PLAYBOOK.map((p) => p.category));
    for (const c of TACTIC_CATEGORIES.filter((c) => c !== "other")) expect(cats.has(c), c).toBe(true);
  });
});
