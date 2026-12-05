import { PHONE } from "@/phone.config";

/**
 * What of the store block is still a placeholder. No secrets: Apiway's «done» check reads it, so an app is not
 * called finished while the store fields hold the kit's example text.
 */
export function GET() {
  const s = PHONE.store;
  const open: string[] = [];
  if (PHONE.name === "My App") open.push("name");
  if (s.bundleId.startsWith("com.example")) open.push("store.bundleId");
  if (s.shortDescription.startsWith("One sentence")) open.push("store.shortDescription");
  if (s.fullDescription.startsWith("What the app does")) open.push("store.fullDescription");
  if (!s.supportEmail && !process.env.APIWAY_OWNER_CONTACT) open.push("store.supportEmail");
  if (s.keywords.some((k) => k.startsWith("keyword "))) open.push("store.keywords");
  if (s.shortDescription.length > 80) open.push("store.shortDescription longer than 80");
  return Response.json({ open });
}
