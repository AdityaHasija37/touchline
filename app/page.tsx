import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ClipboardList, LayoutTemplate, Link2, ShieldCheck, Users } from "lucide-react";
import { LogoMark } from "@/components/brand/logo";
import { SubmitButton } from "@/components/forms/submit-button";
import { buttonVariants } from "@/components/ui/button";
import { demoEnabled } from "@/lib/demo/provision";
import { cn } from "@/lib/utils";
import { startDemo } from "./demo/actions";

const STEPS = [
  { icon: Users, title: "Squad", body: "Paste the list from the group chat. Numbers and positions, once." },
  { icon: LayoutTemplate, title: "Playbook", body: "Draw your shape, your press and your corners. Reuse them every week." },
  { icon: ClipboardList, title: "Plan", body: "Lineup on the pitch, roles, set-piece takers and a fair sub plan." },
  { icon: Link2, title: "Briefing", body: "One link for the team chat. Each player taps Find me to see their job." },
];

const STORIES = [
  {
    eyebrow: "Playbook",
    title: "Draw it once. Use it every Saturday.",
    body: "Start from a 5, 7 or 11-a-side formation, then drag players, draw runs and passes, and mark the zones that matter. Filter by shape, attacking, defending or set pieces.",
    points: ["Labelled tools with a hint for each one", "30-step undo, saves as you go", "Attach any board to a match plan"],
    src: "/landing/playbook.webp",
    alt: "The tactics library: nine boards for a 7v7 team, filtered by type, each with a pitch preview",
  },
  {
    eyebrow: "Match plan",
    title: "The whole plan on one page, in four steps.",
    body: "Pick the lineup on the pitch and players land in the slot that suits them. Then set-piece takers, subs by the minute and the briefing slides. A checklist tells you when it's ready.",
    points: ["Fit badges, roles and duties for every starter", "Planned minutes for everyone, with a fairness nudge", "Private notes that never reach players"],
    src: "/landing/plan.webp",
    alt: "The match plan: a step bar for lineup, set pieces, subs and briefing above the lineup on a 2-3-1 pitch",
  },
];

const FEATURES = [
  {
    src: "/landing/pitch.jpg",
    alt: "The lineup on a 2-3-1 pitch, each player ringed by how well they fit the slot, with a role and duty for each starter",
    title: "Squad on the pitch",
    body: "Pick a formation and players land in the slot that suits them, with a role, a duty and a one-line instruction.",
  },
  {
    src: "/landing/findme-card.jpg",
    alt: "A phone showing a player's Find me card: position, role, set pieces, sub times and planned minutes",
    title: "Find me",
    body: "Players open the link, pick their name and see only their part: position, role, set pieces, when they come on.",
  },
  {
    src: "/landing/subs-phone.jpg",
    alt: "The sub plan slide: substitutions by minute and a bar of planned minutes for every player",
    title: "A fair sub plan",
    body: "Subs by the minute and everyone's planned minutes, with a nudge when someone would get less than half a game.",
    dark: true,
  },
];

function Frame({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-black/10", className)}>
      <div aria-hidden className="flex h-7 items-center gap-1.5 border-b bg-zinc-50 px-3">
        <span className="size-2.5 rounded-full bg-zinc-300" />
        <span className="size-2.5 rounded-full bg-zinc-300" />
        <span className="size-2.5 rounded-full bg-zinc-300" />
        <span className="ml-3 h-3.5 w-48 rounded bg-zinc-200/80" />
      </div>
      {children}
    </div>
  );
}

function DemoButton({ className, label = "Try the demo, no sign-up" }: { className?: string; label?: string }) {
  return (
    <form action={startDemo}>
      <SubmitButton size="lg" pendingLabel="Setting up your demo team…" className={className}>
        {label}
      </SubmitButton>
    </form>
  );
}

export default async function Home({ searchParams }: PageProps<"/">) {
  const { demo } = await searchParams;
  const showDemo = demoEnabled();
  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip bg-background">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-5 text-white sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <LogoMark className="size-8" />
            <span className="font-[family-name:var(--font-barlow)] text-xl font-bold tracking-wide uppercase">Touchline</span>
          </Link>
          <nav aria-label="Site" className="hidden items-center gap-7 text-sm text-white/75 md:flex">
            <a href="#how" className="hover:text-white">
              How it works
            </a>
            <a href="#features" className="hover:text-white">
              Features
            </a>
            <a href="https://github.com/AdityaHasija37/touchline" className="hover:text-white">
              GitHub
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/login" className="rounded-full px-3 py-1.5 text-sm font-medium text-white/85 hover:text-white">
              Sign in
            </Link>
            <Link href="/register" className="hidden rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-zinc-900 hover:bg-white/90 sm:inline-flex">
              Create your team
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero: the pitch, seen from the touchline. */}
        <section className="relative overflow-hidden bg-sidebar pt-28 text-white sm:pt-32">
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.06] [background:repeating-linear-gradient(90deg,#fff_0_80px,transparent_80px_160px)]" />
          <div aria-hidden className="pointer-events-none absolute top-[58%] left-1/2 size-[46rem] -translate-x-1/2 rounded-full border-2 border-white/8" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[58%] h-0.5 bg-white/8" />
          <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6">
            <p className="mx-auto inline-flex items-center gap-2 rounded-full bg-white/8 px-3 py-1 text-xs font-medium text-white/80 ring-1 ring-white/15">
              <span className="size-1.5 rounded-full bg-sidebar-primary" aria-hidden />
              Free · 5, 7 and 11-a-side · try it without signing up
            </p>
            <h1 className="mx-auto mt-6 max-w-4xl text-[3.25rem] leading-[0.95] tracking-tight uppercase sm:text-[5rem] lg:text-[6rem]">
              Saturday&apos;s plan.
              <span className="block text-sidebar-primary">Every player&apos;s job.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/75">
              Most Sunday-league plans live in a group chat, a whiteboard photo and the captain&apos;s head. Touchline keeps the squad, the playbook and the
              match plan in one place, and turns it into a briefing your players actually open.
            </p>
            {demo === "busy" && (
              <p role="alert" className="mx-auto mt-6 max-w-md rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900">
                The demo is busy right now. Please try again in a few minutes.
              </p>
            )}
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {showDemo && <DemoButton className="h-12 rounded-full bg-sidebar-primary px-6 text-base font-semibold text-sidebar-primary-foreground hover:bg-sidebar-primary/90" />}
              <Link
                href="/register"
                className={buttonVariants({
                  size: "lg",
                  variant: "outline",
                  className: "h-12 rounded-full border-white/30 bg-transparent px-6 text-base text-white hover:bg-white/10 hover:text-white",
                })}
              >
                Create your team
              </Link>
            </div>
            {showDemo && (
              <p className="mt-4 text-sm text-white/55">The demo is a private sandbox with a ready-made 7v7 team and a nine-board playbook. It deletes itself after 24 hours.</p>
            )}

            <div className="relative mx-auto mt-14 max-w-5xl">
              <Frame className="translate-y-6 sm:translate-y-10">
                <Image
                  src="/landing/home.webp"
                  alt="Team home: the next match against Riverside Dynamos with its plan progress, a getting-started checklist and the squad, tactics and briefings at a glance"
                  width={2400}
                  height={1500}
                  priority
                  sizes="(min-width: 1024px) 64rem, 100vw"
                />
              </Frame>
              <Image
                src="/landing/phone-lineup.jpg"
                alt="A player's phone showing the starting lineup on a pitch, with their own marker highlighted"
                width={739}
                height={1600}
                className="absolute -right-2 -bottom-2 hidden w-36 rounded-[1.6rem] border-[5px] border-zinc-900 shadow-2xl md:block lg:-right-12 lg:w-44"
              />
            </div>
          </div>
        </section>

        <section id="how" aria-labelledby="how-heading" className="scroll-mt-8 pt-24 sm:pt-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="label text-center text-primary">How it works</p>
            <h2 id="how-heading" className="mt-2 text-center font-[family-name:var(--font-barlow)] text-4xl font-bold uppercase sm:text-5xl">
              Squad list to team talk
            </h2>
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((s, i) => (
                <li key={s.title} className="surface relative p-5">
                  <span className="scoreline absolute top-4 right-5 text-4xl text-primary/15" aria-hidden>
                    {i + 1}
                  </span>
                  <span className="grid size-10 place-items-center rounded-xl bg-accent text-primary">
                    <s.icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 font-semibold">
                    <span className="sr-only">{i + 1}. </span>
                    {s.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="features" aria-label="Features" className="scroll-mt-8">
          <div className="mx-auto grid max-w-6xl gap-24 px-4 py-24 sm:px-6">
            {STORIES.map((s, i) => (
              <article key={s.title} className={cn("grid items-center gap-10", i % 2 ? "lg:grid-cols-[1fr_1.45fr]" : "lg:grid-cols-[1.45fr_1fr]")}>
                <div className={cn(i % 2 && "lg:order-2")}>
                  <Frame>
                    <Image src={s.src} alt={s.alt} width={2400} height={1500} sizes="(min-width: 1024px) 40rem, 100vw" />
                  </Frame>
                </div>
                <div>
                  <p className="label text-primary">{s.eyebrow}</p>
                  <h2 className="mt-2 font-[family-name:var(--font-barlow)] text-4xl leading-[1] font-bold uppercase sm:text-[2.75rem]">{s.title}</h2>
                  <p className="mt-4 text-muted-foreground">{s.body}</p>
                  <ul className="mt-5 grid gap-2.5">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-sm">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="features-heading" className="border-y bg-card">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <p className="label text-center text-primary">On the player&apos;s phone</p>
            <h2 id="features-heading" className="mt-2 text-center font-[family-name:var(--font-barlow)] text-4xl font-bold uppercase sm:text-5xl">
              Every player knows their job
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
              Borrowed from Football Manager and EA FC, cut down to what a Sunday side needs on the way to the pitch.
            </p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((f) => (
                <figure key={f.title} className="grid content-start gap-4">
                  <div className={cn("relative aspect-[4/5] overflow-hidden rounded-2xl shadow-[var(--shadow-card)] ring-1 ring-border", f.dark ? "bg-zinc-950" : "bg-muted")}>
                    <Image
                      src={f.src}
                      alt={f.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className={f.dark ? "object-contain p-3" : "object-cover object-top"}
                    />
                  </div>
                  <figcaption>
                    <span className="block font-semibold">{f.title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{f.body}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="mx-auto mt-14 flex max-w-3xl flex-col gap-4 rounded-2xl bg-accent/60 p-6 sm:flex-row sm:items-center">
              <ShieldCheck className="size-8 shrink-0 text-primary" aria-hidden />
              <p className="text-sm text-accent-foreground">
                Private by default. Your squad and plans are visible only to you. Shared briefings show only what you choose, private notes never leave your
                screen, and you can switch a player link off at any time.{" "}
                <Link href="/privacy" className="font-medium underline underline-offset-4">
                  How we handle data
                </Link>
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="relative overflow-hidden rounded-[2rem] bg-sidebar px-6 py-14 text-center text-white sm:px-12">
            <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.06] [background:repeating-linear-gradient(90deg,#fff_0_64px,transparent_64px_128px)]" />
            <div className="relative">
              <h2 className="font-[family-name:var(--font-barlow)] text-4xl font-bold uppercase sm:text-6xl">Kickoff is Saturday.</h2>
              <p className="mx-auto mt-3 max-w-xl text-white/70">Open the sample team, publish its briefing and look yourself up as a player. Two minutes, no sign-up.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {showDemo && (
                  <DemoButton
                    label="Open the demo team"
                    className="h-12 rounded-full bg-sidebar-primary px-6 text-base font-semibold text-sidebar-primary-foreground hover:bg-sidebar-primary/90"
                  />
                )}
                <Link href="/register" className="inline-flex h-12 items-center gap-2 rounded-full px-5 text-base font-medium text-white/85 hover:text-white">
                  Create your team <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </div>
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
