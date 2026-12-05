// `node scripts/store-shots.mjs <published address>` — real screenshots of every tab at the sizes the stores ask for.
// Needs Playwright once: `npm i -D playwright && npx playwright install chromium`. Without it the script says so and goes on.
import { mkdir, readFile } from "node:fs/promises";

const url = (process.argv[2] || process.env.APP_URL || "").replace(/\/$/, "");
const c = JSON.parse(await readFile("phone.config.json", "utf8"));
let chromium;
const tool = "playwright"; // not a literal: the tool is optional and installed only when screenshots are made
try { ({ chromium } = await import(tool)); } catch { console.log("Screenshots skipped: run `npm i -D playwright && npx playwright install chromium`, then this script again."); process.exit(0); }
if (!url) { console.log("Screenshots skipped: no address."); process.exit(0); }

// CSS pixels × scale = the store's size. iPhone 6.9" 1320×2868, iPhone 6.5" 1284×2778, iPad 13" 2064×2752, Android phone 1080×1920.
// The iOS build is for iPhone and iPad (Capacitor's default), so Apple asks for iPad screenshots and tests on an iPad.
const SIZES = [
// fastlane deliver reads language folders and tells the iPhones apart by pixel size, so both share en-US.
  { dir: "store/screenshots/en-US", tag: "iphone-6.9-", w: 440, h: 956, scale: 3 },
  { dir: "store/screenshots/en-US", tag: "iphone-6.5-", w: 428, h: 926, scale: 3 },
  { dir: "store/screenshots/en-US", tag: "ipad-13-", w: 1032, h: 1376, scale: 2 },
  { dir: "fastlane/metadata/android/en-US/images/phoneScreenshots", tag: "", w: 360, h: 640, scale: 3 },
];
const browser = await chromium.launch();
for (const z of SIZES) {
  await mkdir(z.dir, { recursive: true });
  const ctx = await browser.newContext({ viewport: { width: z.w, height: z.h }, deviceScaleFactor: z.scale, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  let n = 1;
  for (const tab of c.tabs.slice(0, 8)) {
    await page.goto(url + tab.href, { waitUntil: "networkidle" }).catch(() => {});
    await page.waitForTimeout(600);
    await page.screenshot({ path: `${z.dir}/${z.tag}${String(n++).padStart(2, "0")}-${tab.key}.png` });
  }
  await ctx.close();
}
// A short video of every tab for the reviewer (App Review Information → attach, or a link in the notes).
{
  const ctx = await browser.newContext({ viewport: { width: 393, height: 852 }, isMobile: true, hasTouch: true, recordVideo: { dir: "store/video", size: { width: 393, height: 852 } } });
  const page = await ctx.newPage();
  for (const tab of c.tabs.slice(0, 8)) {
    await page.goto(url + tab.href, { waitUntil: "networkidle" }).catch(() => {});
    await page.waitForTimeout(1500);
    await page.mouse.wheel(0, 600).catch(() => {});
    await page.waitForTimeout(1200);
  }
  const video = page.video();
  await ctx.close();
  if (video) { const { rename } = await import("node:fs/promises"); await rename(await video.path(), "store/review-demo.webm").catch(() => {}); }
}
await browser.close();
console.log("Screenshots are in store/screenshots/ and fastlane/metadata/android/. The reviewer's video is store/review-demo.webm.");
