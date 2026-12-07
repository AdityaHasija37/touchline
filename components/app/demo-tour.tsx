import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** A short guided path through the product for demo visitors (recruiters, curious captains). */
export function DemoTour({ teamId, matchId }: { teamId: string; matchId?: string }) {
  const plan = matchId ? `/app/matches/${matchId}/plan` : `/app/teams/${teamId}/matches`;
  const steps = [
    { href: `/app/teams/${teamId}/tactics`, label: "Browse the playbook", hint: "9 boards: press, build-up, corners" },
    { href: plan, label: "Open Saturday's match plan", hint: "lineup on the pitch, set pieces, subs" },
    { href: plan, label: "Preview & publish", hint: "one link for the team chat" },
    { href: plan, label: "Open the player link", hint: "tap Find me and pick a player" },
  ];
  return (
    <section aria-labelledby="tour-heading" className="surface mb-6 p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="tour-heading" className="font-[family-name:var(--font-barlow)] text-2xl font-bold tracking-wide uppercase">
          A two-minute tour
        </h2>
        <p className="text-sm text-muted-foreground">You&apos;re the captain of Sunday Rovers. Kickoff is Saturday.</p>
      </div>
      <ol className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.label}>
            <Link
              href={s.href}
              className="group flex h-full items-start gap-3 rounded-xl bg-muted/60 p-3 text-sm ring-1 ring-border transition hover:bg-accent hover:ring-primary/30 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <span className="scoreline grid size-7 shrink-0 place-items-center rounded-full bg-primary text-base text-primary-foreground">{i + 1}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{s.label}</span>
                <span className="block text-muted-foreground">{s.hint}</span>
              </span>
              <ArrowRight className="mt-0.5 size-4 shrink-0 opacity-50 transition group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden />
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
