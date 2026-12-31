import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { after, before, test } from "node:test";
import { chromium } from "playwright";

let server;
let browser;

before(async () => {
  server = spawn("python3", ["-m", "http.server", "4173", "--bind", "127.0.0.1"], {
    cwd: process.cwd(),
    stdio: "ignore",
  });
  let ready = false;
  for (let attempt = 0; attempt < 50; attempt += 1) {
    try {
      const response = await fetch("http://127.0.0.1:4173/karsilastirma/");
      if (response.ok) { ready = true; break; }
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  assert.equal(ready, true, "static site server did not become ready");
  browser = await chromium.launch({ headless: true });
});

after(async () => {
  await browser?.close();
  server?.kill("SIGTERM");
});

test("comparison table scrolls inside its own region on narrow and desktop viewports", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto("http://127.0.0.1:4173/karsilastirma/");
  await page.locator("tariff-comparison").evaluate(element => {
    element.offers = [{
      provider: "Örnek Sağlayıcı",
      technology: "Glasfaser",
      downloadMbps: 500,
      uploadMbps: 100,
      monthlyPrice: 39.99,
      promoMonthlyPrice: null,
      promoMonths: null,
      setupFee: 49.99,
      contractMonths: 24,
      available: null,
      sourceDate: "2026-12-31",
      sourceUrl: "https://example.com/offer",
      affiliateUrl: null,
      sponsored: false
    }];
  });
  await page.locator("tariff-comparison").evaluate(async element => {
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
  await page.setViewportSize({ width: 320, height: 740 });
  const narrow = await page.locator("tariff-comparison").evaluate(element => {
    const wrap = element.shadowRoot.querySelector(".table-wrap");
    const table = wrap.querySelector("table");
    wrap.scrollLeft = 160;
    return {
      viewport: window.innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      bodyWidth: document.body.scrollWidth,
      wrapWidth: wrap.clientWidth,
      tableWidth: table.scrollWidth,
      scrollLeft: wrap.scrollLeft
    };
  });
  assert.equal(narrow.documentWidth <= narrow.viewport, true, "320px document must not overflow horizontally");
  assert.equal(narrow.bodyWidth <= narrow.viewport, true, "320px body must not overflow horizontally");
  assert.equal(narrow.tableWidth > narrow.wrapWidth, true, "320px table must remain wider than its scroll region");
  assert.equal(narrow.scrollLeft > 0, true, "320px table must scroll inside its own region");

  await page.setViewportSize({ width: 390, height: 844 });
  const mobile = await page.locator("tariff-comparison").evaluate(element => {
    const wrap = element.shadowRoot.querySelector(".table-wrap");
    const table = wrap.querySelector("table");
    wrap.scrollLeft = 200;
    return {
      viewport: window.innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      bodyWidth: document.body.scrollWidth,
      wrapWidth: wrap.clientWidth,
      tableWidth: table.scrollWidth,
      scrollLeft: wrap.scrollLeft,
      role: wrap.getAttribute("role"),
      label: wrap.getAttribute("aria-label"),
      tabIndex: wrap.tabIndex
    };
  });
  assert.equal(mobile.documentWidth <= mobile.viewport, true, "mobile document must not overflow horizontally");
  assert.equal(mobile.bodyWidth <= mobile.viewport, true, "mobile body must not overflow horizontally");
  assert.equal(mobile.tableWidth > mobile.wrapWidth, true, "wide table must remain wider than its scroll region");
  assert.equal(mobile.scrollLeft > 0, true, "table must scroll inside its own region");
  assert.equal(mobile.role, "region");
  assert.match(mobile.label, /kaydırılabilir/i);
  assert.equal(mobile.tabIndex, 0);

  await page.setViewportSize({ width: 1440, height: 1000 });
  const desktop = await page.evaluate(() => ({
    viewport: window.innerWidth,
    documentWidth: document.documentElement.scrollWidth,
    bodyWidth: document.body.scrollWidth
  }));
  assert.equal(desktop.documentWidth <= desktop.viewport, true, "desktop document must not overflow horizontally");
  assert.equal(desktop.bodyWidth <= desktop.viewport, true, "desktop body must not overflow horizontally");
  await page.close();
});
