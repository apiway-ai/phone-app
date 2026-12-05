"use client";

import { Bell, Share2, WifiOff } from "lucide-react";
import { useEffect, useState } from "react";

import { enableNotifications, haptic, isNative, share } from "@/lib/phone/native";

/** «Share» button — the system share sheet. Put it on anything worth sending to a friend. */
export function ShareButton({ title, text, label = "Share" }: { title: string; text: string; label?: string }) {
  return (
    <button type="button" onClick={() => { void haptic(); void share(title, text); }} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-black/15 px-4 text-[15px]">
      <Share2 size={18} /> {label}
    </button>
  );
}

/** «Turn on notifications» — shown only inside the store app, where push exists. Hidden once it is on. */
export function NotifyButton({ label = "Turn on notifications" }: { label?: string }) {
  const [state, setState] = useState<"hidden" | "off" | "on">("hidden");
  useEffect(() => setState(isNative() ? "off" : "hidden"), []);
  if (state === "hidden") return null;
  return (
    <button type="button" disabled={state === "on"} onClick={async () => { if (await enableNotifications()) { setState("on"); void haptic("success"); } }} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-black/15 px-4 text-[15px] disabled:opacity-60">
      <Bell size={18} /> {state === "on" ? "Notifications are on" : label}
    </button>
  );
}

/** A thin bar when the phone has no network; the app's saved screens keep working (public/sw.js). */
export function OfflineBar() {
  const [off, setOff] = useState(false);
  useEffect(() => {
    const sync = () => setOff(!navigator.onLine);
    sync();
    addEventListener("online", sync);
    addEventListener("offline", sync);
    return () => { removeEventListener("online", sync); removeEventListener("offline", sync); };
  }, []);
  if (!off) return null;
  return (
    <div role="status" className="flex items-center justify-center gap-2 bg-black px-3 py-1.5 text-[13px] text-white">
      <WifiOff size={14} /> No connection. Saved screens still work.
    </div>
  );
}

/** Registers the offline cache once. Mounted by PhoneShell. */
export function RegisterSW() {
  useEffect(() => { if ("serviceWorker" in navigator) void navigator.serviceWorker.register("/sw.js").catch(() => {}); }, []);
  return null;
}
