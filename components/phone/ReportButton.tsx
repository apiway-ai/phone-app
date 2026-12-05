"use client";

import { Flag } from "lucide-react";
import { useState } from "react";

/**
 * Required on anything people post for other people (comments, photos, profiles): Apple 1.2 and Google ask for a way
 * to report and to block. `kind` names the thing («comment»), `targetId` is its id, `authorId` lets the viewer block the author.
 */
export function ReportButton({ kind, targetId, authorId }: { kind: string; targetId: string; authorId?: string }) {
  const [done, setDone] = useState("");
  const send = async (block: boolean) => {
    await fetch("/api/report", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ kind, targetId, authorId, block }) });
    setDone(block ? "Blocked. Thanks — we will look at it." : "Thanks. We will look at it.");
  };
  if (done) return <p className="text-[13px] text-black/60">{done}</p>;
  return (
    <span className="inline-flex gap-3 text-[13px] text-black/60">
      <button type="button" className="inline-flex min-h-11 items-center gap-1" onClick={() => send(false)}><Flag size={14} /> Report</button>
      {authorId ? <button type="button" className="min-h-11" onClick={() => send(true)}>Block</button> : null}
    </span>
  );
}
