// `node scripts/store-lint.mjs` — the store's rules as code. Run before «done». Exit 1 when something would get the app refused.
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true }).catch(() => [])) {
    if (["node_modules", ".next", "apiway-kit", "native", "scripts"].includes(e.name)) continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (/\.(tsx?|json|sql)$/.test(e.name)) yield p;
  }
}
const problems = [];
let all = "";
for (const d of ["app", "components", "lib", "db"]) for await (const f of walk(d)) {
  const t = await readFile(f, "utf8");
  all += t + "\n";
  if (/lorem ipsum|TODO: replace|your app name here/i.test(t)) problems.push(`${f}: placeholder text (Apple 2.1 refuses unfinished apps)`);
  if (!f.startsWith("app/admin") && /coming soon|not available yet|available soon|скоро появится|в разработке/i.test(t))
    problems.push(`${f}: «Coming soon» on a screen (Apple 2.1). Make the feature work or take it off the screen.`);
  if (/requestReview|InAppReview|SKStoreReviewController/.test(t) && /onboard|welcome|intro|splash|app\/layout|app\/page/i.test(f))
    problems.push(`${f}: a rating request at the start (Apple 5.6.1). Ask only after a success, never on the first run.`);
}
const usesAi = /apiway[.]ai[.]|from ["'](openai|@anthropic-ai\/sdk|@google\/genai)["']/.test(all);
if (usesAi && !/<AiConsent/.test(all)) problems.push("The app sends what people type to an AI without asking first (Apple 5.1.2). Wrap the AI screen in components/phone/AiConsent.tsx.");
if (usesAi && !/<ReportButton[^>]*kind=["']ai/.test(all)) problems.push("AI answers without a report button (Apple 1.2 for generated content). Put <ReportButton kind=\"ai-answer\" …/> under each AI answer.");
if (/storekit|in-app-purchase|revenuecat|@capgo\/native-purchases|purchases-capacitor/i.test(all) && !/restore purchases/i.test(all))
  problems.push("Purchases without «Restore purchases» (Apple 3.1.1). Add the button next to the paywall, with the price, the period and links to terms and privacy.");
if (/cancel (your )?subscription/i.test(all) && !/apps\.apple\.com\/account\/subscriptions|play\.google\.com\/store\/account\/subscriptions/.test(all))
  problems.push("An own «cancel subscription» flow (Apple 3.1.2). Send people to the store's subscriptions page; no retention screens.");
for (const f of ["app/privacy/page.tsx", "app/terms/page.tsx", "lib/phone/legal.tsx"]) {
  const t = await readFile(f, "utf8").catch(() => "");
  if (/^\s*["']use client["']/.test(t)) problems.push(`${f}: the legal page needs JavaScript. Keep it a server page so it opens as plain HTML.`);
}
if (/from ["']stripe["']|checkout\.stripe\.com|js\.stripe\.com/.test(all)) problems.push("Stripe in the app: digital goods and subscriptions must use Apple and Google purchases (guideline 3.1.1). Remove it from the first version, or sell only real-world things.");
if (/(sign in|log in|continue) with (google|facebook|twitter|x\b)/i.test(all) && !/sign in with apple/i.test(all)) problems.push("A social sign-in without «Sign in with Apple» (guideline 4.8). Remove the social sign-in; the Apiway sign-in is enough.");
if (/create table[^;]*\b(comments?|posts?|messages?|reviews?)\b/i.test(all) && !/<ReportButton/.test(all)) problems.push("People's content (comments, posts, messages) without a report and block button (guideline 1.2). Use components/phone/ReportButton.tsx next to every item.");
if (/\b(casino|poker|slot machine|betting|sportsbook|lottery)\b/i.test(all)) problems.push("Gambling is never built (forbidden-apps).");
if (!/personal_tables|PERSONAL_TABLES/.test(all)) problems.push("lib/phone/delete-data.ts is missing: the account cannot be deleted.");
console.log(problems.length ? problems.map((p) => `✗ ${p}`).join("\n") : "✓ No store problems found.");
process.exit(problems.length ? 1 : 0);
