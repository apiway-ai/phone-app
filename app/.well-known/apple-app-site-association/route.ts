import { PHONE } from "@/phone.config";

/** iPhone: links to the app open it (Universal Links). Fill store.appleTeamId in phone.config.json. */
export function GET() {
  const s = PHONE.store;
  const appID = s.appleTeamId ? `${s.appleTeamId}.${s.bundleId}` : "";
  return Response.json({ applinks: { apps: [], details: appID ? [{ appIDs: [appID], components: [{ "/": "/*" }] }] : [] } });
}
