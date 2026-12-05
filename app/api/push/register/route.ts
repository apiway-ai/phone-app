import { query } from "@/lib/db";
import { viewer } from "@/lib/viewer";

export async function POST(request: Request) {
  const who = await viewer();
  const b = (await request.json().catch(() => ({}))) as { token?: string; platform?: string };
  if (!b.token || b.token.length > 4096) return Response.json({ error: "token is required" }, { status: 400 });
  await query(
    "insert into push_tokens (token, user_id, platform) values ($1,$2,$3) on conflict (token) do update set user_id = excluded.user_id, platform = excluded.platform",
    [b.token, who?.id ?? null, b.platform ?? "unknown"],
  );
  return Response.json({ ok: true });
}
