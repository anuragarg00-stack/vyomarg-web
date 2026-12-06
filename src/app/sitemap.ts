import type { MetadataRoute } from "next";

import { industries } from "@/lib/content/industries";
import { insights } from "@/lib/content/insights";
import { services } from "@/lib/content/services";
import { solutions } from "@/lib/content/solutions";
import { siteConfig } from "@/lib/site";

/** Every page search engines should know about. The draft legal pages are left out until they are final. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services",
    ...services.map((s) => `/services/${s.slug}`),
    "/solutions",
    ...solutions.map((s) => `/solutions/${s.slug}`),
    "/industries",
    ...industries.map((i) => `/industries/${i.slug}`),
    "/work",
    "/about",
    "/how-we-work",
    "/packages",
    "/growth-audit",
    "/book",
    "/faq",
    "/contact",
    "/insights",
    ...insights.map((a) => `/insights/${a.slug}`),
  ];
  return paths.map((path) => ({ url: path === "/" ? siteConfig.url : `${siteConfig.url}${path}` }));
}
