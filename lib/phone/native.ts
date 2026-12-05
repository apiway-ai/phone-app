"use client";

/**
 * What only a real phone app can do. In a browser every call is a quiet no-op or a web fallback, so the same
 * screen works everywhere. In the store app Capacitor injects `window.Capacitor` with the native plugins.
 * Apple refuses an app that is only a website in a frame (guideline 4.2): use these in the app's real actions.
 */
type Plugins = Record<string, Record<string, (...args: unknown[]) => Promise<unknown>>>;
const cap = () => (typeof window === "undefined" ? undefined : (window as unknown as { Capacitor?: { isNativePlatform?: () => boolean; getPlatform?: () => string; Plugins?: Plugins } }).Capacitor);

export const isNative = () => !!cap()?.isNativePlatform?.();
export const platform = () => cap()?.getPlatform?.() ?? "web";

/** A short tap feedback on a successful action. */
export async function haptic(kind: "light" | "success" = "light") {
  const p = cap()?.Plugins;
  if (p?.Haptics) return void (kind === "success" ? p.Haptics.notification?.({ type: "SUCCESS" }) : p.Haptics.impact?.({ style: "LIGHT" })).catch?.(() => {});
  if (typeof navigator !== "undefined") navigator.vibrate?.(kind === "success" ? [20, 40, 20] : 10);
}

/** The system share sheet (the web share dialog in a browser, a copied link where there is none). */
export async function share(title: string, text: string, url = typeof location === "undefined" ? "" : location.href) {
  const p = cap()?.Plugins;
  if (p?.Share) return void (await p.Share.share?.({ title, text, url }));
  if (typeof navigator !== "undefined" && navigator.share) return void (await navigator.share({ title, text, url }).catch(() => {}));
  await navigator.clipboard?.writeText(url).catch(() => {});
}

/** Asks for notification permission and sends the device token to the app. True when notifications are on. */
export async function enableNotifications(): Promise<boolean> {
  // Firebase Messaging gives an FCM token on iPhone and Android alike; plain PushNotifications gives an Apple token on iPhone, which FCM refuses.
  const fcm = cap()?.Plugins?.FirebaseMessaging;
  if (fcm) {
    const asked = (await fcm.requestPermissions?.()) as { receive?: string } | undefined;
    if (asked?.receive !== "granted") return false;
    const { token } = ((await fcm.getToken?.()) ?? {}) as { token?: string };
    if (!token) return false;
    await fetch("/api/push/register", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ token, platform: platform() }) });
    return true;
  }
  const push = cap()?.Plugins?.PushNotifications;
  if (!push) return false;
  const asked = (await push.requestPermissions?.()) as { receive?: string } | undefined;
  if (asked?.receive !== "granted") return false;
  const wait = new Promise<string>((resolve) => {
    (push as unknown as { addListener: (n: string, f: (t: { value: string }) => void) => void }).addListener("registration", (t) => resolve(t.value));
  });
  await push.register?.();
  const token = await wait;
  await fetch("/api/push/register", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ token, platform: platform() }) });
  return true;
}
