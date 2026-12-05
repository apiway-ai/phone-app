import { createSign } from "node:crypto";

import { query } from "@/lib/db";

/**
 * Sends a notification to a person's phones through Firebase Cloud Messaging (it reaches iPhone through Apple's service too).
 * Needs the secret FCM_SERVICE_ACCOUNT (the JSON of a Firebase service account) — ask the person for it with request_code_app_secret.
 * Without it nothing is sent and false comes back, the app keeps working.
 */
export async function sendPush(userId: string, title: string, body: string, url = "/"): Promise<boolean> {
  const raw = process.env.FCM_SERVICE_ACCOUNT;
  if (!raw) return false;
  let sa: { client_email: string; private_key: string; project_id: string };
  try { sa = JSON.parse(raw); } catch { return false; }
  const now = Math.floor(Date.now() / 1000);
  const b64 = (o: object) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const unsigned = `${b64({ alg: "RS256", typ: "JWT" })}.${b64({ iss: sa.client_email, scope: "https://www.googleapis.com/auth/firebase.messaging", aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 })}`;
  const jwt = `${unsigned}.${createSign("RSA-SHA256").update(unsigned).sign(sa.private_key, "base64url")}`;
  const t = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: jwt }) });
  const access = ((await t.json()) as { access_token?: string }).access_token;
  if (!access) return false;
  const rows = await query<{ token: string }>("select token from push_tokens where user_id = $1", [userId]);
  let sent = false;
  for (const { token } of rows) {
    const r = await fetch(`https://fcm.googleapis.com/v1/projects/${sa.project_id}/messages:send`, {
      method: "POST",
      headers: { authorization: `Bearer ${access}`, "content-type": "application/json" },
      body: JSON.stringify({ message: { token, notification: { title, body }, data: { url } } }),
    });
    if (r.ok) sent = true;
    else if (r.status === 404 || (r.status === 400 && (await r.text()).includes("UNREGISTERED"))) await query("delete from push_tokens where token = $1", [token]);
  }
  return sent;
}
