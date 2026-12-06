import type { Metadata } from "next";

import { siteConfig } from "./site";

/**
 * The picture shown when a link is shared. It is set on every page because a
 * page's own `openGraph` replaces the layout's, picture included.
 */
export const shareImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
<<<<<<< HEAD
  alt: "Vyomarg. We help businesses get more leads, more sales and better technology, from marketing to apps to AI.",
=======
  alt: "Business Data. Find the companies that are worth calling. Search for free, and pay only for the records you unlock. The screen shows sample data.",
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
};

/** Title, description, canonical URL, Open Graph and X card for one page. */
export function pageMetadata({
  title,
  description,
  path,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  /** Keep a page (a legal draft, say) out of search results. */
  noindex?: boolean;
}): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    ...(noindex && { robots: { index: false, follow: true } }),
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      url: path,
      title: fullTitle,
      description,
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [shareImage] },
  };
}
