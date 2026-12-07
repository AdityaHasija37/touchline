import { getTeam } from "@/lib/db/teams";

/** Team pages share the app shell's sidebar; each page renders its own header. getTeam 404s on someone else's team. */
export default async function TeamLayout({ children, params }: LayoutProps<"/app/teams/[teamId]">) {
  await getTeam((await params).teamId);
  return children;
}
