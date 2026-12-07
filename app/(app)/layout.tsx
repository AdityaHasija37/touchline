import { cookies } from "next/headers";
import { AppShell } from "@/components/app/app-shell";
import { requireUser } from "@/lib/auth/session";
import { listTeams } from "@/lib/db/teams";
import { formatLabel } from "@/lib/domain/format";
import { signOut } from "@/app/(auth)/actions";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const [user, teams, jar] = await Promise.all([requireUser(), listTeams(), cookies()]);
  const remembered = jar.get("tl-team")?.value ?? null;
  const initialTeamId = teams.find((t) => t.id === remembered)?.id ?? teams[0]?.id ?? null;
  return (
    <AppShell
      teams={teams.map((t) => ({ id: t.id, name: t.name, primaryColor: t.primaryColor, format: formatLabel(t.matchFormat) }))}
      initialTeamId={initialTeamId}
      userName={user.isDemo ? "Demo Captain" : user.displayName || user.email || "You"}
      isDemo={user.isDemo}
      signOut={signOut}
    >
      {children}
    </AppShell>
  );
}
