import { query } from "@/lib/db";
import { viewer } from "@/lib/viewer";

export async function POST(request: Request) {
  const who = await viewer();
  const b = (await request.json().catch(() => ({}))) as { kind?: string; targetId?: string; authorId?: string; block?: boolean };
  if (!b.kind || !b.targetId) return Response.json({ error: "kind and targetId are required" }, { status: 400 });
  await query("insert into content_reports (reporter_id, kind, target_id) values ($1,$2,$3)", [who?.id ?? null, b.kind, String(b.targetId)]);
  if (b.block && b.authorId && who) await query("insert into blocked_users (user_id, blocked_id) values ($1,$2) on conflict do nothing", [who.id, String(b.authorId)]);
  return Response.json({ ok: true });
}
