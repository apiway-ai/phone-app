import type { MetadataRoute } from "next";

import { PHONE } from "@/phone.config";

/** The Home Screen app: opens full-screen, portrait, with the app's own colours and icon. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: PHONE.name,
    short_name: PHONE.name.slice(0, 12),
    description: PHONE.tagline,
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: PHONE.colors.background,
    theme_color: PHONE.colors.accent,
    icons: [
      { src: "/icon", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
