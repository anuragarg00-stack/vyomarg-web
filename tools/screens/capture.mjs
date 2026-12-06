/*
 * Takes the product screens in src/assets/screens by using the real console the
 * way a customer would, with invented data from mock-api.mjs. See "Product
 * screens" in the README for how to run it.
 *
 *   node tools/screens/capture.mjs [console address] [output folder] [--only=leads,lead]
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const args = process.argv.slice(2);
const only = args.find((a) => a.startsWith("--only="))?.slice(7).split(",");
const [consoleUrl = "http://localhost:3000", out = fileURLToPath(new URL("../../src/assets/screens", import.meta.url))] = args.filter((a) => !a.startsWith("--"));
const MOCK = "http://127.0.0.1:8123";

/** Every screen is 2400px wide, so the close-ups in screens.ts stay sharp. */
const WIDTH = 2400;
const DESKTOP = { width: 1728, height: 1080 };
const PHONE = { width: 390, height: 844 };

const reset = (query = "") => fetch(`${MOCK}/__role?r=user${query}`);
await reset().catch(() => {
  console.error("The stand-in API isn't running. Start it first: node tools/screens/mock-api.mjs");
  process.exit(1);
});
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" }).catch(() => chromium.launch({ channel: "msedge" }));

async function open(route, viewport = DESKTOP) {
  const phone = viewport === PHONE;
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: phone ? 3 : WIDTH / viewport.width,
    colorScheme: "light",
    isMobile: phone,
    hasTouch: phone,
  });
  // Light theme, signed in, and past the first-visit hint about filters.
  await context.addInitScript(() => {
    localStorage.setItem("wv_theme", "light");
    localStorage.setItem("wv_session", "1");
    localStorage.setItem("wv_filters_seen", "1");
  });
  const page = await context.newPage();
  await page.goto(consoleUrl + route, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1500);
  if (/waviator/i.test(await page.locator("body").innerText()) || /waviator/i.test(await page.title())) {
    throw new Error("The console still shows the Waviator name. Rebrand it as Business Data first. No pictures were changed.");
  }
  return page;
}

async function save(page, name, clip) {
  await page.mouse.move(2, 2);
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(out, `bd-${name}.jpg`), type: "jpeg", quality: 88, clip });
  console.log("saved", `bd-${name}.jpg`);
}

/* ── The controls on the Leads screen ─────────────────────────────────── */

async function openLeads(viewport) {
  const page = await open("/", viewport);
  const chips = page.getByRole("button", { name: /^Remove .+ filter$/ });
  while (await chips.count()) {
    await chips.first().click();
    await page.waitForTimeout(500);
  }
  const perPage = page.getByRole("combobox", { name: "Rows per page" });
  if ((await perPage.count()) && (await perPage.innerText()).trim() !== "10") {
    await perPage.click();
    await page.getByRole("option", { name: "10", exact: true }).click();
    await page.waitForTimeout(800);
  }
  return page;
}

async function choose(page, filter, value) {
  await page.locator(`#filter-${filter}`).click();
  await page.getByRole("option", { name: value, exact: true }).click();
  await page.waitForTimeout(500);
}

async function chooseTypes(page, types) {
  await page.getByText("Search company type...").first().click();
  for (const type of types) {
    await page.waitForTimeout(250);
    await page.getByRole("option", { name: type, exact: true }).click();
  }
  await page.keyboard.press("Escape");
  await page.waitForTimeout(500);
}

async function toggle(page, group, value) {
  await page.getByRole("radiogroup", { name: group }).getByRole("radio", { name: value, exact: true }).click();
  await page.waitForTimeout(500);
}

/** The first click on a score's heading sorts it from high to low. */
async function sortBy(page, heading) {
  await page.locator("thead th").filter({ hasText: new RegExp(`^${heading}$`) }).first().click();
  await page.waitForTimeout(900);
}

/** The view on the home page: Maharashtra, with a phone number. */
async function maharashtra(page) {
  await choose(page, "state", "Maharashtra");
  await toggle(page, "Phone number", "With");
}

async function tick(page, names) {
  for (const name of names) await page.locator("tr", { hasText: name }).getByRole("checkbox").click();
  await page.waitForTimeout(400);
}
const FIVE = ["Kshitija", "Pravaha", "Orvanta", "Zenvaara", "Meruvan"];

/* ── The screens ──────────────────────────────────────────────────────── */

const screens = {
  async leads() {
    const page = await openLeads();
    await maharashtra(page);
    await save(page, "leads");
  },
  async lead() {
    // Tall enough for the scores, and cut off above Activity and Notes, which
    // show other customers' input. They must not appear.
    const page = await openLeads({ width: 1500, height: 1060 });
    await maharashtra(page);
    await page.getByText("Kshitija Precision Works").first().click();
    await page.waitForTimeout(1500);
    // End just below the score boxes.
    const scores = await page.getByText(/^Score breakdown$/i).first().locator("..").boundingBox();
    if (!scores) throw new Error("Can't find the score breakdown in Lead details.");
    const height = Math.ceil(scores.y + scores.height + 16);
    const below = await page.getByText("Activity Timeline", { exact: true }).first().boundingBox();
    if (below && below.y < height) throw new Error(`Activity starts at ${Math.round(below.y)}px, inside the picture (${height}px).`);
    await save(page, "lead", { x: 0, y: 0, width: 1500, height });
  },
  async masked() {
    const page = await openLeads();
    await maharashtra(page);
    await page.getByText("Orvanta Furniture Works").first().click();
    await page.waitForTimeout(1500);
    // Activity and Notes show other customers' input, so blank them. They sit
    // below the close-up, and blanking keeps the picture's size, so the
    // close-up's position in screens.ts stays the same.
    const panel = page.getByRole("dialog");
    for (const label of ["Activity Timeline", "Notes"]) {
      const heading = panel.getByText(label, { exact: true }).first();
      if (!(await heading.count())) throw new Error(`Can't find "${label}" in Lead details, so it can't be blanked.`);
      await heading.locator("..").evaluate((section) => {
        section.style.visibility = "hidden";
      });
    }
    await save(page, "masked");
  },
  async export() {
    const page = await openLeads();
    await maharashtra(page);
    await tick(page, FIVE);
    await save(page, "select");
    await page.getByRole("button", { name: /^Excel/ }).click();
    await page.waitForTimeout(1200);
    await save(page, "export");
  },
  async partial() {
    await reset("&balance=2");
    const page = await openLeads();
    await maharashtra(page);
    await tick(page, FIVE);
    await page.getByRole("button", { name: /^Excel/ }).click();
    await page.waitForTimeout(1200);
    await save(page, "partial");
  },
  async purchased() {
    await save(await open("/purchased"), "purchased");
  },
  async dashboard() {
    await save(await open("/dashboard"), "dashboard");
  },
  async analytics() {
    const page = await open("/analytics");
    // Past the totals, and above "Search trends", which shows what other
    // customers searched for. It must not appear.
    await page.mouse.move(900, 600);
    await page.mouse.wheel(0, 268);
    await page.waitForTimeout(1600);
    const trends = await page.getByText("Search trends", { exact: true }).first().boundingBox();
    if (trends && trends.y < DESKTOP.height) throw new Error("Search trends is in the picture.");
    await save(page, "analytics");
  },
  async usage() {
    await save(await open("/credits/usage"), "usage");
  },

  // One for each solution page, with the settings listed on that page.
  async erp() {
    await reset("&more=1");
    const page = await openLeads();
    await chooseTypes(page, ["Manufacturer", "Corporate", "Exporter"]);
    await toggle(page, "Phone number", "With");
    await sortBy(page, "ERP");
    await save(page, "leads-erp");
  },
  async web() {
    await reset("&more=1");
    const page = await openLeads();
    await toggle(page, "Phone number", "With");
    await toggle(page, "Website", "Without");
    await sortBy(page, "Web");
    await save(page, "leads-web");
  },
  async loyalty() {
    await reset("&more=1");
    const page = await openLeads();
    await choose(page, "industry", "Building Materials");
    await chooseTypes(page, ["Manufacturer", "Dealer"]);
    await sortBy(page, "Loyaltyiz");
    await save(page, "leads-loyalty");
  },
  async b2b() {
    await reset("&more=1");
    const page = await openLeads();
    await choose(page, "state", "Maharashtra");
    await choose(page, "city", "Pune");
    await choose(page, "industry", "Manufacturing");
    await toggle(page, "Phone number", "With");
    await save(page, "leads-b2b");
  },
  async dealers() {
    await reset("&more=1");
    const page = await openLeads();
    await chooseTypes(page, ["Dealer", "Retailer"]);
    await choose(page, "industry", "Building Materials");
    await choose(page, "state", "Maharashtra");
    await save(page, "leads-dealers");
  },

  async phone() {
    const lead = await open("/", PHONE);
    await lead.getByText("Kshitija Precision Works").first().click();
    await lead.waitForTimeout(1500);
    await save(lead, "phone-lead");
    await save(await open("/credits/recharge", PHONE), "phone-recharge");
  },
};

// --only takes the step names above, not picture names: `export` takes both
// the select and export pictures, for example.
const unknown = (only ?? []).filter((name) => !Object.hasOwn(screens, name));
if (unknown.length) {
  console.error(`Unknown name: ${unknown.join(", ")}. Use one of: ${Object.keys(screens).join(", ")}.`);
  await browser.close();
  process.exit(1);
}

let failed = 0;
for (const [name, take] of Object.entries(screens)) {
  if (only && !only.includes(name)) continue;
  await reset();
  try {
    await take();
  } catch (error) {
    failed += 1;
    console.error(`${name}: ${error.message.split("\n")[0]}`);
    if (/Waviator/.test(error.message)) break;
  }
  await Promise.all(browser.contexts().map((c) => c.close()));
}
await reset();
await browser.close();
process.exitCode = failed ? 1 : 0;
