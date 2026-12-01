import type { MetadataRoute } from "next";

import { features } from "@/lib/content/features";
import { solutions } from "@/lib/content/solutions";
import { siteConfig } from "@/lib/site";

/** Every page search engines should know about. The draft legal pages are left out until they are final. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/product",
    ...features.map((f) => `/features/${f.slug}`),
    ...solutions.map((s) => `/solutions/${s.slug}`),
    "/pricing",
    "/data",
    "/security",
    "/faq",
    "/about",
    "/contact",
    "/signup",
  ];
  return paths.map((path) => ({ url: path === "/" ? siteConfig.url : `${siteConfig.url}${path}` }));
}
