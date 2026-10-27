import { expect, test } from "./fixtures";
import { createConfirmedUser, createTeam, signIn } from "./helpers/users";
import { createFixture, waitLineupSaved } from "./helpers/matches";
import { openAsPlayer, publish } from "./helpers/publish";

test.use({ viewport: { width: 1440, height: 1000 }, timezoneId: "Europe/London" });
test.describe.configure({ timeout: 90_000 });

// UX audit (docs/design/UX-AUDIT.md): the first-run path, from an empty team to a shared briefing.
test("UX-01/02/03/05: overview guides a new team; paste a squad; status follows the plan", async ({ page }) => {
  await signIn(page, await createConfirmedUser("ux"));
  const teamId = await createTeam(page, "UX Five", "5v5");

  await page.goto(`/app/teams/${teamId}`);
  await expect(page.getByRole("heading", { name: "No fixture yet" })).toBeVisible();
  await expect(page.getByTestId("setup-progress")).toHaveText("1 of 6 done");
  await expect(page.getByRole("link", { name: /Add 5 or more players/ })).toHaveAttribute("aria-current", "step");
  // Settings and the danger zone live on their own tab now.
  await expect(page.getByRole("button", { name: "Delete team…" })).toHaveCount(0);
  await page.getByRole("link", { name: "Settings", exact: true }).click();
  await expect(page.getByRole("button", { name: "Delete team…" })).toBeVisible();

  // UX-03: the whole squad in one paste, with a preview of exactly what will be saved.
  await page.getByRole("link", { name: "Squad", exact: true }).click();
  await page.getByRole("button", { name: "Paste a list" }).first().click();
  await page.getByLabel("Squad list").fill("1 Sam Okafor GK\n2 Alex Moreno, defender\n#4 Jo Lindqvist (CB)\n9 Lee Novak striker\n10 Kai Brennan mid/fwd\n11 FWD\nDani Ruiz");
  const preview = page.getByTestId("paste-preview");
  await expect(preview).toContainText("Jo Lindqvist");
  await expect(preview).toContainText("Line 6: No name found");
  await page.getByRole("button", { name: "Add 6 players" }).click();
  await expect(page.getByText("6 players added to the squad.")).toBeVisible();
  await expect(page.getByRole("list", { name: "Active players" }).getByRole("listitem")).toHaveCount(6);
  await expect(page.getByRole("list", { name: "Active players" })).toContainText("Forward");

  // UX-05: one status everywhere, starting as a draft.
  const matchId = await createFixture(page, teamId, "Dynamos");
  await expect(page.getByText("Private to you until you publish")).toBeVisible();
  for (const name of ["Sam Okafor", "Alex Moreno", "Jo Lindqvist", "Lee Novak", "Kai Brennan"]) await page.getByRole("button", { name: `Start ${name}` }).click();
  await waitLineupSaved(page);
  await page.goto(`/app/teams/${teamId}/matches`);
  await expect(page.locator("[data-status]").first()).toHaveAttribute("data-status", "draft");
  await expect(page.getByRole("list", { name: "Upcoming fixtures" })).toContainText("no sections yet");

  await page.goto(`/app/matches/${matchId}/plan`);
  await page.getByRole("button", { name: "Add final reminders" }).click();
  await expect(page.getByTestId("plan-section")).toHaveCount(1);
  await page.goto(`/app/teams/${teamId}`);
  await expect(page.getByRole("region", { name: "Next match" }).or(page.locator("section[aria-labelledby=next-heading]"))).toContainText("Ready to publish");
  await expect(page.getByTestId("setup-progress")).toHaveText("4 of 6 done");

  await page.goto(`/app/teams/${teamId}/matches`);
  await page.getByRole("link", { name: /vs Dynamos/ }).click();
  await page.getByRole("link", { name: "Preview & publish", exact: true }).first().click();
  await publish(page);
  // UX-06: a ready-to-send message for the team chat.
  await expect(page.getByTestId("share-message")).toContainText('tap "Find me" to see your job');
  await expect(page.getByRole("button", { name: "Copy message for the team chat" })).toBeVisible();

  await page.goto("/app/teams");
  await expect(page.locator("[data-status=live]")).toContainText("Briefing live");
  await page.goto(`/app/teams/${teamId}`);
  // Everything but the tactic is done, and the checklist points straight at it.
  await expect(page.getByTestId("setup-progress")).toHaveText("5 of 6 done");
  await expect(page.getByRole("link", { name: /Draw your first shape/ })).toHaveAttribute("aria-current", "step");
});

test("UX-04/07: phones get a sticky publish bar; players get a Find your job prompt", async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, extraHTTPHeaders: { "x-forwarded-for": `10.202.${Math.floor(Math.random() * 250)}.9` } });
  const page = await ctx.newPage();
  await page.goto("/");
  await page.getByRole("button", { name: "Try the demo, no sign-up" }).click();
  await page.waitForURL(/welcome=demo/);
  await page.getByRole("link", { name: /Open Saturday's match plan/ }).click();
  await page.waitForURL(/\/plan$/);
  const bar = page.getByTestId("plan-action-bar");
  await expect(bar).toBeVisible();
  await expect(bar).toContainText("Ready to publish");
  await page.mouse.wheel(0, 4000);
  await expect(bar).toBeInViewport();
  await bar.getByRole("link", { name: "Preview & publish" }).click();
  await page.waitForURL(/\/publish$/);
  const url = await publish(page);

  const { ctx: pctx, page: player } = await openAsPlayer(browser, url, { width: 375, height: 812 });
  await expect(player.getByRole("heading", { name: "vs Riverside Dynamos" })).toBeVisible();
  await expect(player.getByText(/Kickoff in \d+ (day|hour)/)).toBeVisible();
  await player.getByRole("button", { name: /Find your job/ }).click();
  await expect(player.getByRole("dialog", { name: "Find me" })).toBeVisible();
  await pctx.close();
  await ctx.close();
});
