import Link from "next/link";
import { Check } from "lucide-react";
import { Logo, LogoMark } from "@/components/brand/logo";

const POINTS = ["Squad, playbook and match plan in one place", "A briefing every player can open on their phone", "Private by default; you choose what players see"];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh bg-background lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <aside className="relative hidden overflow-hidden bg-sidebar p-10 text-sidebar-foreground lg:flex lg:flex-col">
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.06] [background:repeating-linear-gradient(90deg,#fff_0_72px,transparent_72px_144px)]" />
        <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-40 size-[34rem] rounded-full border-2 border-white/8" />
        <Link href="/" className="relative flex items-center gap-2.5">
          <LogoMark className="size-8" />
          <span className="font-[family-name:var(--font-barlow)] text-xl font-bold tracking-wide uppercase">Touchline</span>
        </Link>
        <div className="relative my-auto max-w-md">
          <p className="font-[family-name:var(--font-barlow)] text-5xl leading-[0.95] font-bold uppercase xl:text-6xl">
            Saturday&apos;s plan.
            <span className="block text-sidebar-primary">Every player&apos;s job.</span>
          </p>
          <ul className="mt-8 grid gap-3">
            {POINTS.map((p) => (
              <li key={p} className="flex gap-3 text-sidebar-foreground/85">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-sidebar-primary text-sidebar-primary-foreground">
                  <Check className="size-3.5" aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </aside>
      <div className="flex flex-col">
        <header className="px-4 py-5 sm:px-8 lg:hidden">
          <Link href="/" className="rounded-md focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
            <Logo />
          </Link>
        </header>
        <main className="flex flex-1 items-start justify-center px-4 pt-8 pb-16 sm:pt-16 lg:items-center lg:pt-0">
          <div className="w-full max-w-sm">
            {children}
            <p className="mt-6 text-center text-xs text-muted-foreground">
              <Link href="/privacy" className="hover:underline">
                How we handle your data
              </Link>
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
