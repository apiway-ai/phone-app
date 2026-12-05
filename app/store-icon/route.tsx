import { ImageResponse } from "next/og";

import { PHONE } from "@/phone.config";

/**
 * The store icon (no transparency, no rounded corners — the stores round it): 1024×1024 for the App Store,
 * `?size=512` for Google Play. Replace the art with the app's own, drawn in units of `size` so both sizes stay one picture.
 */
export async function GET(req: Request) {
  const size = new URL(req.url).searchParams.get("size") === "512" ? 512 : 1024;
  return new ImageResponse(
    (
      <div style={{ width: size, height: size, display: "flex", alignItems: "center", justifyContent: "center", background: PHONE.colors.accent, color: PHONE.colors.background, fontSize: size * 0.47, fontWeight: 700 }}>
        {PHONE.name.slice(0, 1).toUpperCase()}
      </div>
    ),
    { width: size, height: size },
  );
}
