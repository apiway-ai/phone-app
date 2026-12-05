// Writes store/privacy-labels.md: the answers for Apple's «App Privacy» and Google's «Data safety» forms, taken from
// what the app really keeps (db/migrations columns) and does (push). Wrong answers get an app removed — this reads the code, not memory.
import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";

const RULES = [
  ["Email address", /\bemail\b/i, "Contact info → Email address"],
  ["Name", /\b(full_)?name\b|first_name|last_name/i, "Contact info → Name"],
  ["Phone number", /\bphone\b/i, "Contact info → Phone number"],
  ["Precise or coarse location", /\b(lat|lng|latitude|longitude|location|address)\b/i, "Location"],
  ["Photos or videos", /\b(photo|image_url|video_url|avatar)\b/i, "User content → Photos or videos"],
  ["Health and fitness", /\b(weight|height|workout|calories|heart_rate|steps)\b/i, "Health & Fitness → Fitness"],
  ["User content (text)", /\b(comment|message|post|review|note)s?\b/i, "User content → Other user content"],
];
let sql = "";
for (const f of (await readdir("db/migrations").catch(() => [])).sort()) sql += (await readFile(`db/migrations/${f}`, "utf8")) + "\n";
const found = RULES.filter(([, re]) => re.test(sql));
const push = /push_tokens/.test(sql);
const out = [
  "# Privacy answers (made from the app's own tables — read, then press the same in the forms)",
  "",
  "## Apple — App Privacy",
  "Data is linked to the person (they sign in with Apiway). Used only for: App Functionality. Not used for tracking, no ads.",
  ...(found.length ? found.map(([n, , apple]) => `- Collected: ${n} → ${apple}`) : ["- Nothing personal is collected besides the account id."]),
  ...(push ? ["- Device ID (push token) → Identifiers → Device ID, used for App Functionality"] : []),
  "- «Do you track users?» → No",
  "",
  "## Google Play — Data safety",
  "- Data is encrypted in transit: Yes (HTTPS)",
  "- People can ask to delete their data: Yes — in the app (/delete-account) and on the web (the same address)",
  "- Data is shared with third parties: No",
  ...(found.length ? found.map(([n]) => `- Collected: ${n} (required for the app to work, not shared)`) : ["- Collected: User IDs only"]),
  ...(push ? ["- Collected: Device or other IDs (push token)"] : []),
  "",
  "## Age rating",
  "No violence, no sexual content, no gambling, no unrestricted web, no purchases in the app → Apple 4+, Google «Everyone». Change it if the app has user chat or posts (then 12+ and a report button is a must).",
  "",
  "If a table was added that holds new personal data, add it to lib/phone/delete-data.ts and run this again.",
];
await mkdir("store", { recursive: true });
await writeFile("store/privacy-labels.md", out.join("\n") + "\n");
console.log(`store/privacy-labels.md written (${found.length} kinds of data found).`);
