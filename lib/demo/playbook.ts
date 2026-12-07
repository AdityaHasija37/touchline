import { applyOp, type ArrowStyle } from "@/lib/domain/board-ops";
import { boardFromFormation } from "@/lib/domain/formations";
import type { Board, PlayerMarker, TacticCategory } from "@/lib/validation/board";

/**
 * The demo team's playbook: nine 7v7 boards that show what the editor is for, covering a base
 * shape, attacking patterns, defending blocks and set pieces. Pure data plus board ops, so the
 * unit tests can check every board against the schema the database enforces.
 *
 * Coordinates are pitch percentages in vertical orientation: our goal is at y = 100, we attack up.
 */
type Pt = readonly [x: number, y: number];
type Squad = Map<string, { id: string; shirt_number: number | null }>;

export type PlaybookEntry = {
  key: string;
  name: string;
  category: TacticCategory;
  formation: "7-231" | "7-321";
  /** Squad names in formation-slot order. */
  order: string[];
  /** Per-slot position overrides, by slot index. */
  place?: Record<number, Pt>;
  ball?: Pt | null;
  opponents?: Pt[];
  arrows?: [from: Pt, to: Pt, style: ArrowStyle][];
  zones?: { a: Pt; b: Pt; label: string; color?: string }[];
  notes?: { at: Pt; text: string }[];
};

const BACK_231 = ["Sam Okafor", "Alex Moreno", "Jo Lindqvist", "Riley Chen", "Max Adeyemi", "Lee Novak", "Kai Brennan"];
const BACK_321 = ["Sam Okafor", "Alex Moreno", "Jo Lindqvist", "Riley Chen", "Max Adeyemi", "Dani Ruiz", "Kai Brennan"];

export const PLAYBOOK: PlaybookEntry[] = [
  {
    key: "press",
    name: "2-3-1 press",
    category: "defending",
    formation: "7-231",
    order: BACK_231,
    zones: [{ a: [8, 8], b: [44, 30], label: "Press trap" }],
    arrows: [
      [[18, 52], [14, 22], "run"],
      [[50, 54], [20, 46], "pass"],
    ],
    notes: [{ at: [70, 84], text: "Keeper starts every build-up" }],
  },
  {
    key: "shape",
    name: "3-2-1 base shape",
    category: "shape",
    formation: "7-321",
    order: BACK_321,
    ball: [50, 44],
    zones: [{ a: [12, 46], b: [88, 80], label: "Stay within 20 m of each other", color: "#38bdf8" }],
    notes: [{ at: [80, 96], text: "Back three step up together" }],
  },
  {
    key: "build-up",
    name: "Build-up from the keeper",
    category: "attacking",
    formation: "7-231",
    order: BACK_231,
    place: { 1: [14, 84], 2: [86, 84], 4: [50, 72] },
    ball: [50, 94],
    opponents: [
      [36, 66],
      [64, 66],
      [50, 50],
    ],
    arrows: [
      [[50, 92], [17, 84], "pass"],
      [[16, 82], [19, 55], "pass"],
      [[50, 28], [36, 42], "run"],
      [[82, 52], [82, 24], "run"],
    ],
    notes: [{ at: [74, 95], text: "Keeper: pick the free full-back" }],
  },
  {
    key: "counter",
    name: "Counter in three passes",
    category: "attacking",
    formation: "7-231",
    order: BACK_231,
    place: { 3: [20, 40], 4: [50, 60], 5: [80, 40], 6: [50, 34] },
    ball: [50, 62],
    opponents: [
      [30, 30],
      [70, 30],
      [50, 20],
      [50, 4],
    ],
    arrows: [
      [[50, 58], [50, 37], "pass"],
      [[52, 33], [77, 21], "pass"],
      [[80, 38], [78, 22], "run"],
      [[20, 38], [40, 11], "run"],
      [[76, 19], [43, 11], "pass"],
    ],
    zones: [{ a: [30, 2], b: [70, 16], label: "Finish first time" }],
    notes: [{ at: [50, 76], text: "Three passes, then shoot" }],
  },
  {
    key: "low-block",
    name: "Low block when leading",
    category: "defending",
    formation: "7-321",
    order: BACK_321,
    place: { 1: [32, 84], 2: [50, 86], 3: [68, 84], 4: [40, 70], 5: [60, 70], 6: [50, 56] },
    ball: [16, 47],
    opponents: [
      [14, 46],
      [40, 48],
      [60, 48],
      [86, 48],
      [50, 64],
    ],
    arrows: [[[60, 70], [53, 74], "run"]],
    zones: [{ a: [26, 76], b: [74, 98], label: "Protect the D", color: "#f87171" }],
    notes: [{ at: [50, 30], text: "Let them cross from deep. Win the first header." }],
  },
  {
    key: "goal-kick",
    name: "Goal kick: short or long",
    category: "set_piece",
    formation: "7-231",
    order: BACK_231,
    place: { 1: [20, 88], 2: [80, 88], 3: [16, 58], 4: [50, 74], 5: [84, 58], 6: [50, 40] },
    ball: [50, 95],
    opponents: [
      [32, 80],
      [68, 80],
      [50, 62],
    ],
    arrows: [
      [[50, 93], [22, 88], "pass"],
      [[51, 92], [50, 43], "pass"],
    ],
    zones: [{ a: [36, 28], b: [64, 48], label: "Second-ball zone", color: "#a78bfa" }],
    notes: [{ at: [80, 70], text: "Max attacks the knock-down" }],
  },
  {
    key: "corner-attack",
    name: "Attacking corner: near-post flick",
    category: "set_piece",
    formation: "7-231",
    order: BACK_231,
    place: { 0: [50, 90], 1: [34, 56], 2: [66, 56], 3: [97, 4], 4: [48, 18], 5: [62, 20], 6: [40, 24] },
    ball: [98, 2],
    opponents: [
      [50, 3],
      [57, 9],
      [44, 11],
      [62, 15],
    ],
    arrows: [
      [[96, 3], [61, 8], "pass"],
      [[48, 16], [60, 9], "run"],
      [[62, 18], [38, 6], "run"],
      [[40, 22], [44, 15], "run"],
    ],
    zones: [{ a: [54, 2], b: [68, 12], label: "Flick on here" }],
    notes: [{ at: [50, 70], text: "Alex and Jo stay back for the counter" }],
  },
  {
    key: "corner-defend",
    name: "Defending corners",
    category: "set_piece",
    formation: "7-231",
    order: BACK_231,
    place: { 0: [50, 96], 1: [43, 92], 2: [58, 88], 3: [50, 86], 4: [64, 91], 5: [50, 74], 6: [30, 58] },
    ball: [98, 98],
    opponents: [
      [96, 96],
      [46, 84],
      [60, 84],
      [55, 79],
    ],
    arrows: [[[95, 96], [48, 90], "pass"]],
    zones: [{ a: [36, 88], b: [50, 98], label: "Near post: first contact", color: "#38bdf8" }],
    notes: [{ at: [26, 70], text: "Kai stays up for the counter" }],
  },
  {
    key: "kick-off",
    name: "Kick-off routine",
    category: "attacking",
    formation: "7-231",
    order: BACK_231,
    place: { 4: [50, 64], 6: [50, 51] },
    ball: [50, 49],
    arrows: [
      [[50, 52], [50, 62], "pass"],
      [[52, 63], [84, 24], "pass"],
      [[82, 52], [84, 22], "run"],
    ],
    notes: [{ at: [26, 30], text: "Everyone pushes up on the long ball" }],
  },
];

/** Builds the board for one playbook entry, linking markers to the demo squad. */
export function buildPlaybookBoard(entry: PlaybookEntry, squad: Squad): Board {
  let board = boardFromFormation(7, entry.formation);
  const markers = board.objects.filter((o): o is PlayerMarker => o.kind === "player");
  markers.forEach((m, i) => {
    const p = squad.get(entry.order[i]);
    if (p) board = applyOp(board, { type: "assign", id: m.id, playerId: p.id, label: String(p.shirt_number ?? i + 1) });
    const to = entry.place?.[i];
    if (to) board = applyOp(board, { type: "move", id: m.id, to: { x: to[0], y: to[1] } });
  });
  const ball = board.objects.find((o) => o.kind === "ball");
  if (ball && entry.ball === null) board = applyOp(board, { type: "remove", id: ball.id });
  else if (ball && entry.ball) board = applyOp(board, { type: "move", id: ball.id, to: { x: entry.ball[0], y: entry.ball[1] } });
  for (const [x, y] of entry.opponents ?? []) board = applyOp(board, { type: "add-player", team: "away", at: { x, y } });
  for (const z of entry.zones ?? []) {
    board = applyOp(board, { type: "add-zone", a: { x: z.a[0], y: z.a[1] }, b: { x: z.b[0], y: z.b[1] }, color: z.color });
    board = applyOp(board, { type: "update-zone", id: board.objects.at(-1)!.id, label: z.label });
  }
  for (const [from, to, style] of entry.arrows ?? []) {
    board = applyOp(board, { type: "add-arrow", from: { x: from[0], y: from[1] }, to: { x: to[0], y: to[1] }, style });
  }
  for (const n of entry.notes ?? []) board = applyOp(board, { type: "add-text", at: { x: n.at[0], y: n.at[1] }, text: n.text });
  return board;
}
