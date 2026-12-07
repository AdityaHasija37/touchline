"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Copy, LayoutTemplate, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { EmptyState } from "@/components/app/empty-state";
import { LocalTime } from "@/components/app/local-time";
import { BoardSvg } from "@/components/board/board-svg";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { deleteTactic, duplicateTactic } from "@/app/(app)/app/tactics/actions";
import type { Formation } from "@/lib/domain/formations";
import type { Team } from "@/lib/db/teams";
import type { TacticSummary } from "@/lib/db/tactics";
import { formatLabel } from "@/lib/domain/format";
import { CATEGORY_LABELS, TACTIC_CATEGORIES, type TacticCategory } from "@/lib/validation/board";
import { cn } from "@/lib/utils";
import { NewTacticDialog } from "./new-tactic-dialog";

export function TacticsLibrary({ team, tactics, formations }: { team: Team; tactics: TacticSummary[]; formations: Formation[] }) {
  const router = useRouter();
  const [creating, setCreating] = useState(false);
  const [deleting, setDeleting] = useState<TacticSummary | null>(null);
  const [pending, startTransition] = useTransition();
  const [filter, setFilter] = useState<TacticCategory | "all">("all");
  const present = TACTIC_CATEGORIES.filter((c) => tactics.some((t) => t.category === c));
  const filters = [
    { id: "all" as const, label: "All", count: tactics.length },
    ...present.map((c) => ({ id: c, label: CATEGORY_LABELS[c], count: tactics.filter((t) => t.category === c).length })),
  ];
  const shown = filter === "all" ? tactics : tactics.filter((t) => t.category === filter);

  const duplicate = (t: TacticSummary) =>
    startTransition(async () => {
      const res = await duplicateTactic(t.id);
      if (res.status === "success") toast.success(res.message);
      else if (res.status === "error") toast.error(res.message ?? "Couldn't duplicate.");
      router.refresh();
    });

  const confirmDelete = () =>
    startTransition(async () => {
      if (!deleting) return;
      const res = await deleteTactic(deleting.id);
      if (res.status === "success") toast.success(res.message);
      else if (res.status === "error") toast.error(res.message ?? "Couldn't delete.");
      setDeleting(null);
      router.refresh();
    });

  return (
    <>
      {tactics.length === 0 ? (
        <EmptyState
          icon={<LayoutTemplate className="size-10" aria-hidden />}
          title="No tactics yet"
          description="Start with a formation or a blank pitch."
          action={
            <Button size="lg" onClick={() => setCreating(true)}>
              <Plus aria-hidden /> Create tactic
            </Button>
          }
        />
      ) : (
        <div className="grid gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div role="group" aria-label="Filter by type" className="flex flex-wrap gap-1.5">
              {filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={cn(
                    "inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-sm font-medium transition focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
                    filter === f.id ? "bg-foreground text-background" : "bg-card text-muted-foreground ring-1 ring-border hover:text-foreground",
                  )}
                >
                  {f.label}
                  <span className={cn("text-xs tabular-nums", filter === f.id ? "opacity-70" : "opacity-60")}>{f.count}</span>
                </button>
              ))}
            </div>
            <Button onClick={() => setCreating(true)}>
              <Plus aria-hidden /> New tactic
            </Button>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-label="Tactics">
            {shown.map((t) => (
              <li key={t.id} className="min-w-0">
                <article className="group surface flex h-full flex-col overflow-hidden transition hover:border-primary/40">
                  <Link
                    href={`/app/tactics/${t.id}`}
                    className="relative flex justify-center bg-[var(--pitch-grass)] px-6 pt-4 focus-visible:outline-none"
                    tabIndex={-1}
                    aria-hidden
                  >
                    <div className="h-56 w-auto overflow-hidden rounded-t-md shadow-lg transition group-hover:-translate-y-0.5 [&_svg]:h-full [&_svg]:w-auto">
                      {t.board ? <BoardSvg board={t.board} teamColor={team.primaryColor} showLabels={false} decorative /> : <div className="aspect-[68/105] h-full bg-muted" />}
                    </div>
                  </Link>
                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="min-w-0 truncate font-semibold">
                        <Link href={`/app/tactics/${t.id}`} className="hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
                          {t.name}
                        </Link>
                      </h2>
                      <Badge variant="secondary" className={cn("shrink-0", CATEGORY_TONE[t.category])}>
                        {CATEGORY_LABELS[t.category]}
                      </Badge>
                    </div>
                    {note(t) && <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">“{note(t)}”</p>}
                    <p className="mt-2 text-xs text-muted-foreground">
                      {contents(t)} · <LocalTime iso={t.updatedAt} prefix="Edited " />
                    </p>
                    <div className="mt-auto flex gap-1 pt-3 -ml-2">
                      <Button variant="ghost" size="sm" disabled={pending} onClick={() => duplicate(t)} aria-label={`Duplicate ${t.name}`}>
                        <Copy aria-hidden /> Duplicate
                      </Button>
                      <Button variant="ghost" size="sm" disabled={pending} onClick={() => setDeleting(t)} aria-label={`Delete ${t.name}`}>
                        <Trash2 aria-hidden /> Delete
                      </Button>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      )}

      <NewTacticDialog open={creating} onOpenChange={setCreating} team={team} formations={formations} />

      <Dialog open={deleting !== null} onOpenChange={(o) => !o && setDeleting(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete “{deleting?.name}”?</DialogTitle>
            <DialogDescription>
              This permanently deletes this tactics board. Briefings you&apos;ve already published keep their own copy.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleting(null)}>
              Cancel
            </Button>
            <Button variant="destructive" disabled={pending} onClick={confirmDelete}>
              {pending ? "Deleting…" : "Delete tactic"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

const CATEGORY_TONE: Record<TacticCategory, string> = {
  shape: "bg-sky-100 text-sky-900",
  attacking: "bg-amber-100 text-amber-900",
  defending: "bg-rose-100 text-rose-900",
  set_piece: "bg-violet-100 text-violet-900",
  other: "",
};

/** The board's first note, used as the card's one-line description. */
function note(t: TacticSummary): string | null {
  const text = t.board?.objects.find((o) => o.kind === "text");
  return text && text.kind === "text" ? text.text : null;
}

function contents(t: TacticSummary): string {
  if (!t.board) return "Board unavailable";
  const n = (k: string) => t.board!.objects.filter((o) => o.kind === k).length;
  const parts = [
    formatLabel(t.format),
    `${t.board.objects.filter((o) => o.kind === "player" && o.team === "home").length} players`,
    n("arrow") && `${n("arrow")} arrow${n("arrow") === 1 ? "" : "s"}`,
    n("zone") && `${n("zone")} zone${n("zone") === 1 ? "" : "s"}`,
  ].filter(Boolean);
  return parts.join(" · ");
}
