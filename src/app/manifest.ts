import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";

/**
 * The web app manifest: the name, colours and icons a phone uses when someone
 * adds the site to their home screen. Every icon here is a file in public/.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.name,
    description: siteConfig.description,
    id: "/",
    start_url: "/",
    scope: "/",
    display: "browser",
    lang: "en-GB",
    theme_color: siteConfig.themeColor,
    background_color: siteConfig.themeColor,
    icons: [
      { src: "/brand/vyomarg-mark.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
