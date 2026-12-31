import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = "http://127.0.0.1:3210";
const asset = "Ember Grain 35mm"; // An illustrative asset that is not saved by default.
const collection = "Browser regression collection";
let browser;

before(async () => {
  const response = await fetch(origin);
  assert.ok(response.ok, "Start the local production app on port 3210 first");
  browser = await chromium.launch({
    ...(process.env.BVAULT_CHROMIUM_EXECUTABLE
      ? { executablePath: process.env.BVAULT_CHROMIUM_EXECUTABLE }
      : {}),
  });
});

after(async () => {
  await browser?.close();
});

async function waitForLibraryHydration(page) {
  // The sample library starts with four saved assets; the summary renders
  // zero on the server and only shows the real count after hydration.
  await page.locator('[aria-label="Library summary"] dd').last().filter({ hasText: /^04$/ }).waitFor();
}

async function withWorkspace(viewport, run) {
  const context = await browser.newContext({ viewport });
  try {
    // Never allow an accidentally configured cloud account or third-party
    // service to receive requests during this local sample-data test.
    await context.route("**/*", (route) =>
      new URL(route.request().url()).origin === origin ? route.continue() : route.abort(),
    );
    const page = await context.newPage();
    page.setDefaultTimeout(10_000);
    await page.goto(`${origin}/library`);
    await waitForLibraryHydration(page);
    await run(page);
  } finally {
    await context.close();
  }
}

for (const viewport of [{ width: 1280, height: 800 }, { width: 390, height: 844 }]) {
  test(`save and unsave across navigation/reload at ${viewport.width}px`, async () => {
    await withWorkspace(viewport, async (page) => {
      const save = page.getByRole("button", { name: `Save ${asset}`, exact: true });
      await save.click();
      await page.getByRole("button", { name: `Remove ${asset} from saved`, exact: true }).waitFor();
      await page.goto(`${origin}/saved`);
      const remove = page.getByRole("button", { name: `Remove ${asset} from saved`, exact: true });
      await remove.waitFor();
      await page.reload();
      await remove.click();
      await page.getByRole("button", { name: `Open details for ${asset}`, exact: true }).waitFor({ state: "detached" });
      await page.goto(`${origin}/library`);
      await waitForLibraryHydration(page);
      await save.waitFor();
      assert.equal(await save.getAttribute("aria-pressed"), "false");
    });
  });

  test(`create, add, remove and delete a collection at ${viewport.width}px`, async () => {
    await withWorkspace(viewport, async (page) => {
      await page.goto(`${origin}/collections`);
      await page.getByRole("button", { name: "New collection", exact: true }).click();
      await page.getByRole("textbox", { name: "Collection name" }).fill(collection);
      await page.getByRole("button", { name: "Create collection", exact: true }).click();
      await page.getByRole("heading", { name: collection, exact: true }).waitFor();

      await page.goto(`${origin}/library`);
      await page.getByRole("button", { name: `Open details for ${asset}`, exact: true }).click();
      const drawer = page.getByRole("dialog");
      const pick = drawer.getByRole("button", { name: new RegExp(`^${collection}\\s*0$`) });
      assert.equal(await pick.getAttribute("aria-pressed"), "false");
      await pick.click();
      const included = drawer.getByRole("button", { name: new RegExp(`^${collection}\\s*1$`) });
      await included.waitFor();
      assert.equal(await included.getAttribute("aria-pressed"), "true");
      await drawer.getByRole("button", { name: "Close", exact: true }).click();

      await page.goto(`${origin}/collections`);
      const card = page.getByRole("button", { name: new RegExp(`^${collection}\\s+1 asset`) });
      await card.click();
      await page.reload();
      await card.click();
      const remove = page.getByRole("button", { name: `Remove ${asset} from ${collection}`, exact: true });
      await remove.click();
      await page.getByText("This collection is empty.", { exact: false }).waitFor();
      await page.getByRole("button", { name: "Delete collection", exact: true }).click();
      await page.getByRole("button", { name: new RegExp(`^${collection}`) }).waitFor({ state: "detached" });
      await page.waitForFunction((name) => {
        const state = JSON.parse(localStorage.getItem("bvault.workspace.v1") || "{}");
        return Array.isArray(state.collections) && !state.collections.some((item) => item.name === name);
      }, collection);
      await page.goto(`${origin}/library`);
      await waitForLibraryHydration(page);
      await page.getByRole("button", { name: `Open details for ${asset}`, exact: true }).waitFor();
      await page.getByRole("link", { name: /Collections/ }).click();
      await page.getByRole("heading", { name: /Group assets by/ }).waitFor();
      assert.equal(await page.getByRole("button", { name: new RegExp(`^${collection}`) }).count(), 0);
    });
  });
}
