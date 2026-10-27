"use client";

import { useState, useTransition } from "react";
import { ClipboardPaste } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { addPlayers } from "@/app/(app)/app/teams/actions";
import { MAX_PASTE, parseSquad } from "@/lib/domain/squad-paste";
import { POSITION_LABELS } from "@/lib/validation/player";

const EXAMPLE = "1 Sam Okafor GK\n2 Alex Moreno defender\n8 Max Adeyemi, mid\n9 Lee Novak striker";

/** Add the whole squad in one go (UX-03), with a preview of exactly what will be saved. */
export function PasteSquad({ teamId, variant = "outline", size }: { teamId: string; variant?: "outline" | "default"; size?: "lg" }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [pending, startTransition] = useTransition();
  const rows = parseSquad(text);
  const valid = rows.filter((r) => !r.error);
  const tooMany = valid.length > MAX_PASTE;

  const submit = () =>
    startTransition(async () => {
      const res = await addPlayers(
        teamId,
        valid.map(({ name, shirtNumber, preferredPositions }) => ({ name, shirtNumber, preferredPositions })),
      );
      if (res.status === "success") {
        toast.success(res.message);
        setText("");
        setOpen(false);
      } else if (res.status === "error") toast.error(res.message ?? "Couldn't add the players.");
    });

  return (
    <>
      <Button variant={variant} size={size} onClick={() => setOpen(true)}>
        <ClipboardPaste aria-hidden /> Paste a list
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Paste your squad</DialogTitle>
            <DialogDescription>
              One player per line, straight from a group chat or spreadsheet. Shirt numbers and positions are optional and can go anywhere on the line.
            </DialogDescription>
          </DialogHeader>
          <label htmlFor="squad-paste" className="text-sm font-medium">
            Squad list
          </label>
          <textarea
            id="squad-paste"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={7}
            placeholder={EXAMPLE}
            className="w-full rounded-lg border border-input bg-transparent px-3 py-2 font-mono text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          />
          {rows.length > 0 && (
            <section aria-label="Preview" aria-live="polite">
              <h3 className="mb-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Preview · {valid.length} player{valid.length === 1 ? "" : "s"}
                {rows.length > valid.length && ` · ${rows.length - valid.length} line${rows.length - valid.length === 1 ? "" : "s"} skipped`}
              </h3>
              <ul className="grid max-h-56 gap-1 overflow-y-auto rounded-lg border p-2" data-testid="paste-preview">
                {rows.map((r) => (
                  <li key={r.line} className="flex items-center gap-2 text-sm">
                    <span className="w-7 shrink-0 text-right text-muted-foreground tabular-nums">{r.shirtNumber ?? "–"}</span>
                    {r.error ? (
                      <span className="text-destructive">
                        Line {r.line}: {r.error}
                      </span>
                    ) : (
                      <>
                        <span className="min-w-0 flex-1 truncate">{r.name}</span>
                        {r.preferredPositions.map((p) => (
                          <Badge key={p} variant="secondary">
                            {POSITION_LABELS[p]}
                          </Badge>
                        ))}
                      </>
                    )}
                  </li>
                ))}
              </ul>
              {tooMany && <p className="mt-1 text-sm text-destructive">Add at most {MAX_PASTE} players at a time.</p>}
            </section>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={submit} disabled={pending || valid.length === 0 || tooMany}>
              {pending ? "Adding…" : valid.length ? `Add ${valid.length} player${valid.length === 1 ? "" : "s"}` : "Add players"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
