// UX audit capture: every screen, empty and filled states, desktop and phone. Local only.
// Usage: node --env-file=.env.local scripts/capture-ux-audit.mjs <outDir>
import { chromium } from "@playwright/test";
import { createClient } from "@supabase/supabase-js";

const out = process.argv[2] ?? "docs/design/audit/before";
const base = "http://localhost:3000";
const browser = await chromium.launch();
const DESK = { width: 1440, height: 900 };
const PHONE = { width: 390, height: 844 };
const ip = () => `10.90.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}`;
const newCtx = (viewport, mobile = false) =>
  browser.newContext({ viewport, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile, timezoneId: "Europe/London", extraHTTPHeaders: { "x-forwarded-for": ip() } });
const settle = async (p) => {
  await p.waitForLoadState("load");
  await p.waitForTimeout(900);
};
const shot = async (p, name, full = true) => {
  await settle(p);
  await p.screenshot({ path: `${out}/${name}.png`, fullPage: full });
  console.log(name);
};

// A. Signed out
for (const [vp, tag, mobile] of [[DESK, "d", false], [PHONE, "m", true]]) {
  const p = await (await newCtx(vp, mobile)).newPage();
  for (const [name, path] of [["landing", "/"], ["login", "/login"], ["register", "/register"], ["reset", "/reset-password"], ["privacy", "/privacy"], ["briefing-unavailable", "/p#nope"]]) {
    await p.goto(base + path);
    await shot(p, `${tag}-a-${name}`);
  }
}

// B. Brand-new user: empty states
const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const email = `audit-${Date.now()}@example.test`;
await admin.auth.admin.createUser({ email, password: "matchday-ready-1", email_confirm: true });
const fresh = await (await newCtx(DESK)).newPage();
await fresh.goto(base + "/login");
await fresh.getByLabel("Email").fill(email);
await fresh.getByLabel("Password").fill("matchday-ready-1");
await fresh.getByRole("button", { name: "Sign in" }).click();
await fresh.waitForURL(/\/app\/teams/);
await shot(fresh, "d-b-empty-dashboard");
await fresh.goto(base + "/app/teams/new");
await shot(fresh, "d-b-new-team");
await fresh.getByLabel("Team name").fill("Audit Rovers");
await fresh.getByText("7v7", { exact: true }).click();
await fresh.getByRole("button", { name: /Create team/ }).click();
await fresh.waitForURL(/\/app\/teams\/[0-9a-f-]{36}/);
await shot(fresh, "d-b-after-create-team");
const teamUrl = fresh.url().match(/.*\/app\/teams\/[0-9a-f-]{36}/)[0];
await fresh.goto(teamUrl);
await shot(fresh, "d-b-empty-team-overview");
for (const s of ["squad", "tactics", "matches"]) {
  await fresh.goto(`${teamUrl}/${s}`);
  await shot(fresh, `d-b-empty-${s}`);
}
await fresh.goto(`${teamUrl}/squad`);
await fresh.getByRole("button", { name: "Paste a list" }).first().click();
await fresh.getByLabel("Squad list").fill("1 Sam Okafor GK\n2 Alex Moreno defender\n4 Jo Lindqvist, def\n8 Max Adeyemi mid\n9 Lee Novak striker\n10 Kai Brennan mid/fwd\n14 Dani Ruiz midfielder\n17 Toni Walsh forward");
await shot(fresh, "d-b-paste-squad", false);
await fresh.goto(base + "/app/does-not-exist");
await shot(fresh, "d-b-404");

// C. Demo sandbox: filled states
const dctx = await newCtx(DESK);
const d = await dctx.newPage();
await d.goto(base);
await d.getByRole("button", { name: "Try the demo, no sign-up" }).click();
await d.waitForURL(/welcome=demo/);
await shot(d, "d-c-dashboard-demo");
const team = await d.getByRole("link", { name: /Sunday Rovers/ }).first().getAttribute("href");
await d.goto(base + team);
await shot(d, "d-c-team-overview");
for (const s of ["squad", "tactics", "matches", "settings"]) {
  await d.goto(`${base}${team}/${s}`);
  await shot(d, `d-c-${s}`);
}
await d.goto(`${base}${team}/tactics`);
await d.locator('a[href^="/app/tactics/"]').first().click();
await d.waitForURL(/\/app\/tactics\//);
await d.waitForTimeout(1500);
await shot(d, "d-c-editor", false);
await d.goto(`${base}${team}/matches`);
await d.locator('a[href$="/plan"]').first().click();
await d.waitForURL(/\/plan$/);
const planUrl = d.url();
await shot(d, "d-c-plan");
await d.getByRole("link", { name: "Preview & publish" }).click();
await d.waitForURL(/\/publish$/);
const publishUrl = d.url();
await shot(d, "d-c-publish-before");
await d.waitForLoadState("networkidle").catch(() => {});
await d.getByRole("button", { name: "Publish briefing" }).click();
const link = await d.getByLabel("Share this link").inputValue();
await shot(d, "d-c-publish-after");
await d.goto(publishUrl.replace(/\/publish$/, "/present"));
await d.waitForTimeout(1200);
await shot(d, "d-c-presenter", false);

const pd = await (await newCtx({ width: 1280, height: 720 })).newPage();
await pd.goto(link);
await pd.getByRole("heading", { name: /vs / }).first().waitFor();
await shot(pd, "d-c-public-title", false);

// D. Phone views of the app and the briefing
const mctx = await browser.newContext({ viewport: PHONE, deviceScaleFactor: 2, isMobile: true, hasTouch: true, timezoneId: "Europe/London" });
await mctx.addCookies(await dctx.cookies());
const m = await mctx.newPage();
await m.goto(base + "/app/teams");
await shot(m, "m-d-dashboard");
await m.goto(base + team);
await shot(m, "m-d-team-overview");
await m.goto(`${base}${team}/squad`);
await shot(m, "m-d-squad");
await m.goto(planUrl);
await shot(m, "m-d-plan");
await m.goto(publishUrl);
await shot(m, "m-d-publish");
const mp = await (await newCtx(PHONE, true)).newPage();
await mp.goto(link);
await mp.getByRole("heading", { name: /vs / }).first().waitFor();
await shot(mp, "m-d-public-title", false);
await mp.getByLabel("Jump to slide").selectOption({ index: 1 });
await shot(mp, "m-d-public-lineup", false);
await mp.getByRole("button", { name: "Find me" }).click();
await shot(mp, "m-d-findme-empty", false);
await browser.close();
