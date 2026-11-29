/**
 * sdk/visual-qa.mjs — Real Headless Browser Visual & DOM Verification Gate
 * Verifies a live URL at 1440x900 (desktop) and 360x800 (mobile) using Playwright:
 * - Zero uncaught console/page errors
 * - Real web fonts loaded (document.fonts)
 * - Zero broken <img> tags (naturalWidth === 0)
 * - Zero horizontal scroll overflow
 * - Captures real PNG screenshots for visual inspection
 */

import fs from "node:fs";
import path from "node:path";

export async function verifyRenderedUrl({
  url,
  outDir = ".qa-screenshots",
  expectedFonts = [],
}) {
  if (!url || !/^https?:\/\//.test(String(url))) {
    throw new Error("visualQa.verifyRenderedUrl requires an http:// or https:// `url` (e.g. 'http://localhost:3000').");
  }

  let playwright;
  try {
    playwright = await import("playwright");
  } catch {
    throw new Error(
      "PLAYWRIGHT_NOT_INSTALLED: Install Playwright to run live browser visual QA (`npm i -D playwright && npx playwright install chromium`) or use Chrome DevTools MCP."
    );
  }

  fs.mkdirSync(outDir, { recursive: true });
  const browser = await playwright.chromium.launch({ headless: true });
  const viewports = [
    { name: "desktop-1440", width: 1440, height: 900 },
    { name: "mobile-360", width: 360, height: 800 },
  ];

  const report = { url, passed: true, viewports: [] };

  try {
    for (const vp of viewports) {
      const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
      const consoleErrors = [];
      const consoleWarnings = [];
      const failedRequests = [];
      page.on("console", (msg) => {
        if (msg.type() === "error") consoleErrors.push(msg.text());
        if (msg.type() === "warning") consoleWarnings.push(msg.text());
      });
      page.on("pageerror", (err) => consoleErrors.push(err.message));
      page.on("requestfailed", (req) => failedRequests.push(`${req.method()} ${req.url()}: ${req.failure()?.errorText || "failed"}`));

      await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
      await page.evaluate(() => document.fonts.ready);

      const metrics = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll("img"));
        const brokenImages = imgs
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.getAttribute("src") || "(empty src)");
        const loadedFonts = Array.from(document.fonts)
          .filter((f) => f.status === "loaded")
          .map((f) => f.family.replace(/['"]/g, ""));
        const horizontalOverflowPx = Math.max(
          0,
          document.documentElement.scrollWidth - window.innerWidth
        );
        const unnamedButtons = Array.from(document.querySelectorAll("button,a,input,select,textarea"))
          .filter((el) => {
            if (el.hidden || el.getAttribute("aria-hidden") === "true") return false;
            const label = el.getAttribute("aria-label") || el.textContent?.trim() || el.getAttribute("title") || el.getAttribute("placeholder") || "";
            return label.length === 0;
          })
          .length;
        const undersizedTapTargets = Array.from(document.querySelectorAll("button,a,input,select"))
          .filter((el) => {
            const rect = el.getBoundingClientRect();
            return rect.width > 0 && rect.height > 0 && (rect.width < 44 || rect.height < 44);
          })
          .map((el) => el.outerHTML.slice(0, 180));
        const overlapCount = Array.from(document.querySelectorAll("body *"))
          .filter((el) => {
            const style = getComputedStyle(el);
            return style.position === "fixed" || style.position === "sticky";
          })
          .filter((el) => {
            const rect = el.getBoundingClientRect();
            return rect.width > window.innerWidth || rect.height > window.innerHeight || rect.left < -1 || rect.top < -1;
          })
          .length;
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        return {
          imageCount: imgs.length,
          brokenImages,
          loadedFonts: [...new Set(loadedFonts)],
          horizontalOverflowPx,
          unnamedButtons,
          undersizedTapTargets,
          overlapCount,
          reducedMotion,
        };
      });

      const screenshotPath = path.join(outDir, `${vp.name}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: true });
      await page.close();

      const missingFonts = expectedFonts.filter(
        (f) => !metrics.loadedFonts.some((lf) => lf.toLowerCase().includes(f.toLowerCase()))
      );
      const vpPassed =
        consoleErrors.length === 0 &&
        failedRequests.length === 0 &&
        metrics.brokenImages.length === 0 &&
        metrics.horizontalOverflowPx <= 1 &&
        metrics.unnamedButtons === 0 &&
        metrics.overlapCount === 0 &&
        metrics.undersizedTapTargets.length === 0 &&
        missingFonts.length === 0;

      if (!vpPassed) report.passed = false;
      report.viewports.push({
        viewport: vp.name,
        passed: vpPassed,
        screenshotPath,
        consoleErrors,
        consoleWarnings,
        failedRequests,
        missingFonts,
        ...metrics,
      });
    }
  } finally {
    await browser.close();
  }

  return report;
}
