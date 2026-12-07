"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { CalendarDays, ChevronsUpDown, Home, LayoutTemplate, LogOut, Plus, Settings, Users } from "lucide-react";
import { LogoMark } from "@/components/brand/logo";
import { cn } from "@/lib/utils";
import { setActiveTeam, useActiveTeam } from "./active-team";

export type ShellTeam = { id: string; name: string; primaryColor: string; format: string };

const TEAM_PATH = /^\/app\/teams\/([0-9a-f-]{36})/;

function sections(teamId: string) {
  const base = `/app/teams/${teamId}`;
  return [
    { href: base, label: "Home", icon: Home, exact: true },
    { href: `${base}/squad`, label: "Squad", icon: Users },
    { href: `${base}/tactics`, label: "Tactics", icon: LayoutTemplate },
    { href: `${base}/matches`, label: "Matches", icon: CalendarDays },
    { href: `${base}/settings`, label: "Settings", icon: Settings },
  ];
}

/** Where a page outside /teams/[id] belongs: the editor is part of Tactics, plans and publishing are Matches. */
function isActive(pathname: string, href: string, label: string, exact?: boolean) {
  if (exact) return pathname === href;
  if (pathname.startsWith(href)) return true;
  if (label === "Tactics") return pathname.startsWith("/app/tactics/");
  if (label === "Matches") return pathname.startsWith("/app/matches/") || pathname.startsWith("/app/plans/");
  return false;
}

export function AppShell({
  teams,
  initialTeamId,
  userName,
  isDemo,
  signOut,
  children,
}: {
  teams: ShellTeam[];
  initialTeamId: string | null;
  userName: string;
  isDemo: boolean;
  signOut: () => Promise<void>;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const fromUrl = pathname.match(TEAM_PATH)?.[1] ?? null;
  useEffect(() => {
    if (fromUrl) setActiveTeam(fromUrl);
  }, [fromUrl]);
  const activeId = useActiveTeam(fromUrl ?? initialTeamId);
  const team = teams.find((t) => t.id === (fromUrl ?? activeId)) ?? teams[0] ?? null;
  const nav = team ? sections(team.id) : [];

  return (
    <div className="min-h-dvh bg-background">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2">
        Skip to content
      </a>

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-sidebar text-sidebar-foreground lg:flex">
        <Link href="/app/teams" className="flex h-16 items-center gap-2.5 px-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring">
          <LogoMark className="size-8" />
          <span className="font-[family-name:var(--font-barlow)] text-xl font-bold tracking-wide uppercase">Touchline</span>
        </Link>

        {team ? (
          <div className="px-3">
            <Link
              href="/app/teams"
              className="group flex items-center gap-3 rounded-xl bg-sidebar-accent px-3 py-2.5 transition hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
              aria-label={teams.length > 1 ? "Switch team" : "All teams"}
            >
              <span aria-hidden className="size-8 shrink-0 rounded-lg ring-1 ring-white/20" style={{ backgroundColor: team.primaryColor }} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">{team.name}</span>
                <span className="block text-xs text-sidebar-foreground/85">{team.format}</span>
              </span>
              <ChevronsUpDown className="size-4 text-sidebar-foreground/50 group-hover:text-sidebar-foreground" aria-hidden />
            </Link>
          </div>
        ) : null}

        <nav aria-label="Team sections" className="mt-4 flex-1 px-3">
          <ul className="grid gap-0.5">
            {nav.map((item) => {
              const active = isActive(pathname, item.href, item.label, item.exact);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
                      active ? "bg-sidebar-primary text-sidebar-primary-foreground" : "text-sidebar-foreground/85 hover:bg-white/8 hover:text-sidebar-foreground",
                    )}
                  >
                    <item.icon className="size-[18px]" aria-hidden />
                    {item.label}
                  </Link>
                </li>
              );
            })}
            {!team && (
              <li>
                <Link href="/app/teams/new" className="flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium text-sidebar-foreground/85 hover:bg-white/8">
                  <Plus className="size-[18px]" aria-hidden /> New team
                </Link>
              </li>
            )}
          </ul>
        </nav>

        <div className="grid gap-3 bg-sidebar p-3">
          {isDemo && (
            <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-xs leading-relaxed text-sidebar-foreground/85">
              <p className="font-semibold text-sidebar-foreground">Demo sandbox</p>
              <p className="mt-0.5">Change anything. It deletes itself after 24 hours.</p>
              <a href="/register" className="mt-2 inline-block font-semibold text-sidebar-primary underline-offset-4 hover:underline">
                Create a real account
              </a>
            </div>
          )}
          <div className="flex items-center gap-2 border-t border-sidebar-border pt-3">
            <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-sidebar-accent text-xs font-semibold">
              {userName.slice(0, 1).toUpperCase()}
            </span>
            <span className="min-w-0 flex-1 truncate text-sm">{userName}</span>
            <form action={signOut}>
              <button
                type="submit"
                className="inline-flex h-8 items-center gap-1.5 rounded-md bg-sidebar px-2 text-xs font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
              >
                <LogOut className="size-3.5" aria-hidden /> Sign out
              </button>
            </form>
          </div>
        </div>
      </aside>

      {/* Phone and tablet top bar */}
      <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur lg:hidden">
        {isDemo && (
          <p className="bg-sidebar px-4 py-1.5 text-center text-xs text-sidebar-foreground/85">
            Demo sandbox, deletes in 24 h ·{" "}
            <a href="/register" className="font-semibold text-sidebar-primary underline-offset-4 hover:underline">
              Create a real account
            </a>
          </p>
        )}
        <div className="flex h-14 items-center gap-3 px-4">
          <Link href="/app/teams" aria-label="Touchline, all teams" className="shrink-0">
            <LogoMark className="size-8" />
          </Link>
          {team ? (
            <Link href="/app/teams" aria-label={teams.length > 1 ? "Switch team" : "All teams"} className="flex min-w-0 flex-1 items-center gap-2">
              <span aria-hidden className="size-3 shrink-0 rounded-full ring-1 ring-black/10" style={{ backgroundColor: team.primaryColor }} />
              <span className="truncate text-sm font-semibold">{team.name}</span>
              <ChevronsUpDown className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />
            </Link>
          ) : (
            <span className="flex-1 font-[family-name:var(--font-barlow)] text-lg font-bold uppercase">Touchline</span>
          )}
          <form action={signOut}>
            <button type="submit" className="inline-flex h-9 items-center gap-1.5 rounded-md px-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
              <LogOut className="size-4" aria-hidden /> Sign out
            </button>
          </form>
        </div>
      </header>

      <div className="lg:pl-64">
        <main id="main" className={cn("mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-10 lg:py-10", nav.length > 0 && "pb-28 lg:pb-10")}>
          {children}
        </main>
      </div>

      {/* Phone and tablet tab bar */}
      {nav.length > 0 && (
        <nav aria-label="Team sections" className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
          <ul className="mx-auto grid max-w-lg grid-cols-5">
            {nav.map((item) => {
              const active = isActive(pathname, item.href, item.label, item.exact);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn("flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium", active ? "text-primary" : "text-muted-foreground")}
                  >
                    <item.icon className={cn("size-5", active && "stroke-[2.25]")} aria-hidden />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
  );
}
