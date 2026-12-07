// UI v2 ("Matchday") visuals: landing images and README/docs screenshots, from a fresh demo sandbox (DEC-66).
// Local only. Each run uses one demo slot (5 per visitor per hour).
// Usage: node scripts/capture-ui-v2.mjs   (BASE defaults to http://localhost:3000)
import { chromium } from "@playwright/test";
import sharp from "sharp";

const base = process.env.BASE ?? "http://localhost:3000";
const browser = await chromium.launch();
const jpg = (buf, file, width) => sharp(buf).resize({ width }).jpeg({ quality: 84, mozjpeg: true }).toFile(file);
const webp = (buf, file) => sharp(buf).webp({ quality: 82 }).toFile(file);

// Landing hero for the README.
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 1080 }, deviceScaleFactor: 2 });
  await page.goto(base);
  await page.waitForTimeout(2500);
  await jpg(await page.screenshot(), "docs/images/hero.jpg", 2280);
}

const page = await browser.newPage({ viewport: { width: 1280, height: 860 }, deviceScaleFactor: 2 });
await page.goto(base);
await page.getByRole("button", { name: "Try the demo, no sign-up" }).click();
await page.waitForURL(/\/app\/teams\/[0-9a-f-]{36}/, { timeout: 60_000 });
const team = page.url().split("?")[0];

// Product shots show a captain's view: no demo card, no tour, a neutral name.
async function tidy() {
  await page.addStyleTag({ content: "aside .rounded-xl.border.border-white\\/10{display:none!important}" });
  await page.evaluate(() => {
    for (const el of document.querySelectorAll("aside span")) {
      if (el.textContent === "Demo Captain") el.textContent = "Alex Rivera";
      if (el.textContent === "D") el.textContent = "A";
    }
    document.querySelector("#tour-heading")?.closest("section")?.remove();
  });
  await page.waitForTimeout(300);
}
async function shot(name, { landing } = {}) {
  await page.waitForTimeout(1800);
  await tidy();
  const buf = await page.screenshot();
  await jpg(buf, `docs/images/${name}.jpg`, 1600);
  if (landing) await webp(await sharp(buf).resize({ width: 2400 }).toBuffer(), `public/landing/${landing}.webp`);
}

await page.goto(team);
await shot("team-home", { landing: "home" });
await page.goto(`${team}/tactics`);
await shot("playbook", { landing: "playbook" });
await page.getByRole("link", { name: "Build-up from the keeper" }).click();
await page.locator("[data-testid=pitch-stage] canvas").first().waitFor();
await shot("editor");
await page.goto(team);
await page.getByRole("link", { name: /Open the plan/ }).click();
await page.waitForURL(/plan$/);
await shot("plan", { landing: "plan" });
await page.getByRole("link", { name: "Preview & publish" }).first().click();
await page.waitForURL(/publish$/);
await shot("publish");

await browser.close();
