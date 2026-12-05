// `node scripts/store-pack.mjs https://your-published-address` — makes EVERYTHING the stores ask for, in ./store/ and ./fastlane/:
// listing.md, icon-1024.png, screenshots (store-shots.mjs), privacy-labels.md, review-notes.md, capacitor config,
// fastlane metadata (App Store + Google Play) and CHECKLIST.md with what is still open. Run it after the app is published.
import { spawnSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";

const url = (process.argv[2] || process.env.APP_URL || "").replace(/\/$/, "");
const c = JSON.parse(await readFile("phone.config.json", "utf8"));
const s = c.store;
await mkdir("store", { recursive: true });

const missing = [];
if (!url) missing.push("The published address (pass it: node scripts/store-pack.mjs https://…). The app must be published as «Anyone with the link»: reviewers have no Apiway account");
if (s.bundleId.startsWith("com.example")) missing.push("store.bundleId (e.g. com.yourcompany.app)");
if (!s.supportEmail) missing.push("store.supportEmail");
if (s.shortDescription.startsWith("One sentence") || s.shortDescription.length > 80) missing.push("store.shortDescription (up to 80 characters)");
if (s.fullDescription.startsWith("What the app does")) missing.push("store.fullDescription");

await writeFile(
  "store/listing.md",
  `# ${c.name} — store listing\n\nName: ${c.name}\nSubtitle / short description (≤80): ${s.shortDescription}\nCategory: ${s.category}\nAge rating: ${s.ageRating}\nKeywords: ${s.keywords.join(", ")}\nSupport URL: ${url}/support\nPrivacy policy URL: ${url}/privacy\nTerms URL: ${url}/terms\nAccount deletion URL: ${url}/delete-account\nSupport email: ${s.supportEmail}\nBundle / package id: ${s.bundleId}\n\n## Full description\n\n${s.fullDescription}\n`,
);

await writeFile(
  "native/capacitor.config.json",
  JSON.stringify(
    {
      appId: s.bundleId,
      appName: c.name,
      webDir: "www",
      server: { url, cleartext: false },
      ios: { contentInset: "always", backgroundColor: c.colors.background },
      android: { backgroundColor: c.colors.background },
      plugins: { SplashScreen: { backgroundColor: c.colors.background, launchAutoHide: true, launchShowDuration: 800 }, PushNotifications: { presentationOptions: ["badge", "sound", "alert"] } },
    },
    null,
    2,
  ),
);
await mkdir("native/www", { recursive: true });
await writeFile("native/www/index.html", `<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><body style="background:${c.colors.background}"><script>location.replace(${JSON.stringify(url || "/")})</script>`);

// Fastlane metadata: `fastlane ios release` and `fastlane android release` upload exactly this.
const w = async (p, t) => { await mkdir(p.split("/").slice(0, -1).join("/"), { recursive: true }); await writeFile(p, t); };
const m = "fastlane/metadata";
await w(`${m}/en-US/name.txt`, c.name);
await w(`${m}/en-US/subtitle.txt`, s.shortDescription);
await w(`${m}/en-US/description.txt`, s.fullDescription);
await w(`${m}/en-US/keywords.txt`, s.keywords.join(","));
await w(`${m}/en-US/support_url.txt`, `${url}/support`);
await w(`${m}/en-US/privacy_url.txt`, `${url}/privacy`);
await w(`${m}/en-US/marketing_url.txt`, url);
await w(`${m}/review_information/notes.txt`, reviewNotes());
await w(`${m}/review_information/email_address.txt`, s.supportEmail);
await w(`${m}/android/en-US/title.txt`, c.name.slice(0, 30));
await w(`${m}/android/en-US/short_description.txt`, s.shortDescription);
await w(`${m}/android/en-US/full_description.txt`, s.fullDescription);

await writeFile("store/review-notes.md", reviewNotes());
function reviewNotes() {
  return `The app opens without an account: no sign-in is needed to see everything.\nThe screens show example content so every feature can be seen at once.\nPush notifications are optional (Me tab).\nAccount deletion: ${url || "<address>"}/delete-account — also inside the app.\nSupport: ${s.supportEmail || "<email>"}\nA short video of every screen is attached (store/review-demo.webm).\n`;
}

if (url) {
  const r = await fetch(`${url}/store-icon`).catch(() => null);
  if (r?.ok) {
    const icon = Buffer.from(await r.arrayBuffer());
    await writeFile("store/icon-1024.png", icon);
    // Google Play wants 512×512.
    const play = await fetch(`${url}/store-icon?size=512`).catch(() => null);
    if (play?.ok) await w("fastlane/metadata/android/en-US/images/icon.png", Buffer.from(await play.arrayBuffer()));
  } else missing.push("icon-1024.png (the app's /store-icon did not answer)");
}

for (const script of ["privacy-labels.mjs", "store-shots.mjs"]) {
  const r = spawnSync("node", [`scripts/${script}`, url], { stdio: "inherit" });
  if (r.status !== 0) missing.push(`${script} did not finish (see above)`);
}

await writeFile(
  "store/CHECKLIST.md",
  `# Before you submit\n\n${missing.length ? missing.map((m) => `- [ ] ${m}`).join("\n") : "- [x] Everything the scripts can fill is filled."}\n- [ ] Apple Developer account ($99/year; a company needs a D-U-N-S number) and Google Play account ($25 once)\n- [ ] Google Play, a NEW personal account: 12 testers in closed testing for 14 days before production. A company account skips this\n- [ ] Keys for the upload (give them to the agent as secrets): App Store Connect API key (APP_STORE_CONNECT_KEY_ID, _ISSUER_ID, _KEY), Google Play service account (GOOGLE_PLAY_JSON)\n- [ ] Then: \`fastlane ios release\` and \`fastlane android release\`, or push to the cloud build (codemagic.yaml)\n- [ ] Answer the privacy forms with store/privacy-labels.md, the age rating with the kit's answers\n`,
);
console.log(`store/ and fastlane/ are ready. ${missing.length ? `Still open: ${missing.length} — see store/CHECKLIST.md` : "Nothing missing."}`);
