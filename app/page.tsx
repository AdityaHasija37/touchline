import Image from "next/image";
import Link from "next/link";
import { ClipboardList, LayoutTemplate, Link2, ShieldCheck, Users } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { SubmitButton } from "@/components/forms/submit-button";
import { buttonVariants } from "@/components/ui/button";
import { demoEnabled } from "@/lib/demo/provision";
import { startDemo } from "./demo/actions";

const STEPS = [
  { icon: Users, title: "Squad", body: "Add your players once. Numbers, positions, and who's available." },
  { icon: LayoutTemplate, title: "Shape", body: "Start from a 5, 7 or 11-a-side formation. Drag players, draw runs, mark zones." },
  { icon: ClipboardList, title: "Plan", body: "Put Saturday's lineup on the pitch with roles, set-piece takers and a fair sub plan. Add notes only you can see." },
  { icon: Link2, title: "Briefing", body: "Publish a frozen briefing. Each player taps Find me to see their own job, or you print the PDF." },
];

const FEATURES = [
  {
    src: "/landing/pitch.jpg",
    alt: "The lineup on a 2-3-1 pitch, each player ringed by how well they fit the slot, with a role and duty for each starter",
    title: "Squad on the pitch",
    body: "Pick a formation and players land in the slot that suits them. Give each one a role, a duty and a one-line instruction.",
  },
  {
    src: "/landing/findme-card.jpg",
    alt: "A phone showing a player's Find me card: position, role, set pieces, sub times and planned minutes",
    title: "Find me",
    body: "Players open the link, pick their name and see only their part: position, role, set pieces, when they come on or off.",
  },
  {
    src: "/landing/subs-phone.jpg",
    alt: "The sub plan slide: substitutions by minute and a bar of planned minutes for every player",
    title: "A fair sub plan",
    body: "Plan subs by the minute and see everyone's planned minutes, with a nudge when someone would get less than half a game.",
    dark: true,
  },
];

export default async function Home({ searchParams }: PageProps<"/">) {
  const { demo } = await searchParams;
  const showDemo = demoEnabled();
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <Logo />
        <Link href="/login" className={buttonVariants({ variant: "ghost" })}>
          Sign in
        </Link>
      </header>

      <main className="flex-1">
        <section className="mx-auto grid w-full max-w-6xl gap-10 px-4 pt-8 pb-16 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:pt-16">
          <div className="grid gap-6">
            <p className="text-sm font-semibold tracking-wide text-primary uppercase">For grassroots captains and coaches</p>
            <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Your match plan, from squad list to team talk.</h1>
            <p className="max-w-xl text-lg text-muted-foreground">
              Most Sunday-league plans live in a group chat, a whiteboard photo and the captain&apos;s head. Touchline keeps the squad, the shape and the
              plan in one place, and turns it into a briefing your players can actually open.
            </p>
            {demo === "busy" && (
              <p role="alert" className="rounded-lg border border-amber-500/40 bg-amber-50 px-3 py-2 text-sm text-amber-900">
                The demo is busy right now. Please try again in a few minutes.
              </p>
            )}
            <div className="flex flex-wrap gap-3">
              {showDemo && (
                <form action={startDemo}>
                  <SubmitButton size="lg" pendingLabel="Setting up your demo team…">
                    Try the demo, no sign-up
                  </SubmitButton>
                </form>
              )}
              <Link href="/register" className={buttonVariants({ size: "lg", variant: showDemo ? "outline" : "default" })}>
                Create your team
              </Link>
            </div>
            {showDemo && <p className="text-sm text-muted-foreground">The demo is a private sandbox with a ready-made 7v7 team. It deletes itself after 24 hours.</p>}
          </div>
          <div className="relative">
            <Image
              src="/landing/editor.jpg"
              alt="The tactics editor: a 7v7 pitch with players, a pressing zone, runs and a note, next to an inspector panel"
              width={1600}
              height={1075}
              priority
              className="rounded-xl border shadow-xl"
            />
            <Image
              src="/landing/phone-lineup.jpg"
              alt="A player's phone showing the starting lineup on a pitch, with their own marker highlighted"
              width={739}
              height={1600}
              className="absolute -bottom-8 -left-4 hidden w-32 rounded-xl border-4 border-zinc-900 shadow-2xl sm:block lg:-left-10 lg:w-40"
            />
          </div>
        </section>

        <section aria-labelledby="how-heading" className="border-y bg-muted/40">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <h2 id="how-heading" className="text-2xl font-semibold tracking-tight">
              How it works
            </h2>
            <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((s, i) => (
                <li key={s.title} className="rounded-2xl border bg-card p-5">
                  <div className="flex items-center gap-2 text-primary">
                    <s.icon className="size-5" aria-hidden />
                    <span className="text-sm font-semibold">
                      {i + 1}. {s.title}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="features-heading" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 id="features-heading" className="text-2xl font-semibold tracking-tight">
            Every player knows their job
          </h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Borrowed from Football Manager and EA FC, cut down to what a Sunday side needs on the way to the pitch.
          </p>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <figure key={f.title} className="grid content-start gap-3">
                <div className={`relative aspect-[4/5] overflow-hidden rounded-xl border shadow-sm ${f.dark ? "bg-zinc-950" : "bg-card"}`}>
                  <Image src={f.src} alt={f.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className={f.dark ? "object-contain p-3" : "object-cover object-top"} />
                </div>
                <figcaption>
                  <span className="block font-semibold">{f.title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{f.body}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            The plan won&apos;t publish until the lineup is complete, private notes never leave your screen, and you can switch a player link off at any time.
          </p>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
          <div className="flex flex-col gap-4 rounded-2xl border bg-card p-6 sm:flex-row sm:items-center">
            <ShieldCheck className="size-8 shrink-0 text-primary" aria-hidden />
            <p className="text-sm text-muted-foreground">
              Private by default. Your squad and plans are visible only to you. Shared briefings show only what you choose, and links are stored as
              one-way fingerprints, never in readable form.{" "}
              <Link href="/privacy" className="text-primary underline underline-offset-4">
                How we handle data
              </Link>
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-6 text-sm text-muted-foreground sm:px-6">
          <span>
            Created by <span className="font-medium text-foreground">Aditya Hasija</span> · an early product built as a portfolio project.
          </span>
          <div className="flex gap-4">
            <a href="https://github.com/AdityaHasija37/touchline" className="underline underline-offset-4 hover:text-foreground">
              GitHub
            </a>
            <Link href="/privacy" className="underline underline-offset-4 hover:text-foreground">
              Privacy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
