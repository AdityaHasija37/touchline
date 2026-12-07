import { expect, test } from "./fixtures";
import { openAsPlayer, publish } from "./helpers/publish";

test.use({ viewport: { width: 1440, height: 1000 }, timezoneId: "Europe/London" });
test.describe.configure({ timeout: 90_000 });

const visitor = (n: number) => ({ "x-forwarded-for": `10.200.${n}.${Math.floor(Math.random() * 250) + 1}` });

test("one click from the landing page into a ready sandbox; publish and view as a player", async ({ browser }) => {
  const ctx = await browser.newContext({ extraHTTPHeaders: visitor(1), timezoneId: "Europe/London", viewport: { width: 1440, height: 1000 } });
  const page = await ctx.newPage();
  await page.goto("/");
  await page.getByRole("button", { name: "Try the demo, no sign-up" }).click();
  // The demo opens on the team's home, with the tour and Saturday's match.
  await expect(page).toHaveURL(/\/app\/teams\/[0-9a-f-]{36}\?welcome=demo$/);
  await expect(page.getByText("Demo sandbox", { exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "A two-minute tour" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "vs Riverside Dynamos" })).toBeVisible();
  await expect(page.getByRole("link", { name: /^Squad 9/ })).toBeVisible();
  // The playbook: nine boards across shape, attacking, defending and set pieces.
  await page.getByRole("link", { name: "Tactics", exact: true }).click();
  await expect(page.getByRole("list", { name: "Tactics" }).getByRole("listitem")).toHaveCount(9);
  await page.getByRole("button", { name: /^Set piece/ }).click();
  await expect(page.getByRole("list", { name: "Tactics" }).getByRole("listitem")).toHaveCount(3);
  await page.getByRole("link", { name: "Home", exact: true }).click();

  await page.getByRole("link", { name: /Open Saturday's match plan/ }).click();
  await expect(page).toHaveURL(/\/app\/matches\/[0-9a-f-]{36}\/plan$/);
  await expect(page.getByTestId("starter-count")).toHaveText("7/7");
  await expect(page.getByTestId("plan-section")).toHaveCount(4);
  await expect(page.getByText("Ready to publish.")).toBeVisible();

  await page.getByRole("link", { name: "Preview & publish" }).click();
  const url = await publish(page);
  const { ctx: pctx, page: player } = await openAsPlayer(browser, url, { width: 375, height: 812 });
  await expect(player.getByRole("heading", { name: "vs Riverside Dynamos" })).toBeVisible();
  // 1.1 slides from the seeded formation, set pieces and sub plan come before the sections.
  await player.getByLabel("Jump to slide").selectOption({ label: "2. Starting lineup" });
  await expect(player.getByRole("img", { name: "2-3-1 on the pitch" })).toBeVisible();
  await expect(player.getByTestId("viewer")).toContainText("Pressing forward (Attack)");
  await player.getByLabel("Jump to slide").selectOption({ label: "3. Set pieces" });
  await expect(player.getByTestId("viewer")).toContainText("Jo Lindqvist → Their #9");
  await player.getByLabel("Jump to slide").selectOption({ label: "4. Sub plan" });
  await expect(player.getByTestId("viewer")).toContainText("On Toni Walsh · off Lee Novak");
  await player.getByLabel("Jump to slide").selectOption({ label: "5. Our press" });
  for (const label of ["2. Starting lineup", "3. Set pieces", "4. Sub plan"]) {
    await player.getByLabel("Jump to slide").selectOption({ label });
    expect(await player.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), label).toBeLessThanOrEqual(0);
    expect(await player.locator("[aria-roledescription=slide] .\\@container").evaluate((el) => el.scrollWidth - el.clientWidth), label).toBeLessThanOrEqual(0);
  }
  await player.getByLabel("Jump to slide").selectOption({ label: "5. Our press" });
  await expect(player.getByTestId("viewer")).toContainText("Show them inside");
  await expect(player.getByTestId("viewer")).not.toContainText("Players never see this");
  await pctx.close();
  await ctx.close();
});

test("each visitor gets an isolated sandbox, and demo creation is rate-limited", async ({ browser }) => {
  const ip = visitor(2);
  const a = await browser.newContext({ extraHTTPHeaders: ip });
  const pa = await a.newPage();
  await pa.goto("/");
  await pa.getByRole("button", { name: "Try the demo, no sign-up" }).click();
  await expect(pa).toHaveURL(/\/app\/teams\/[0-9a-f-]{36}\?welcome=demo/);
  const teamA = new URL(pa.url()).pathname;

  const b = await browser.newContext({ extraHTTPHeaders: visitor(3) });
  const pb = await b.newPage();
  await pb.goto("/");
  await pb.getByRole("button", { name: "Try the demo, no sign-up" }).click();
  await expect(pb).toHaveURL(/\/app\/teams\/[0-9a-f-]{36}\?welcome=demo/);
  expect(new URL(pb.url()).pathname).not.toBe(teamA);
  expect((await pb.goto(teamA))?.status()).toBe(404);

  // Same network: 5 per hour. This visitor has used 1, so 4 more succeed and the 6th is turned away.
  for (let i = 0; i < 5; i++) {
    const c = await browser.newContext({ extraHTTPHeaders: ip });
    const pc = await c.newPage();
    await pc.goto("/");
    await pc.getByRole("button", { name: "Try the demo, no sign-up" }).click();
    if (i < 4) await expect(pc).toHaveURL(/welcome=demo/);
    else await expect(pc.getByText("The demo is busy right now.")).toBeVisible();
    await c.close();
  }
  await a.close();
  await b.close();
});
