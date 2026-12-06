import type { ServiceSlug } from "./types";

/**
 * Case studies for Our Work, the home page and each service page.
 *
 * Add only real work, published with the client's permission, with numbers you
 * can show if asked. While this list is empty, those places say plainly that
 * case studies are on their way: they never show placeholders.
 */
export type CaseStudy = {
  slug: string;
  /** The client's name, or a description if they prefer not to be named ("A UK accounting firm"). */
  client: string;
  title: string;
  summary: string;
  /** Up to three results, each a number and what it measures: { value: "2×", label: "booked calls in 90 days" }. */
  results: { value: string; label: string }[];
  services: ServiceSlug[];
  /** A link to the full story or the live work, if there is one. */
  href?: string;
};

export const caseStudies: CaseStudy[] = [];

export function caseStudiesFor(service: ServiceSlug): CaseStudy[] {
  return caseStudies.filter((c) => c.services.includes(service));
}

/** One piece of finished work for the portfolio: a site, an app, a brand. */
export type PortfolioItem = {
  /** The client or project name, as the client agreed to be named. */
  title: string;
  /** What it is, in a few words: "Business website", "Shopify shop", "iOS and Android app". */
  type: string;
  service: ServiceSlug;
  /** The live site or app, opened in a new tab. */
  href?: string;
  /** A screenshot saved in /public, such as "/work/client-site.png". */
  image?: string;
};

/**
 * The portfolio on /work. Add items only with the client's permission. The
 * Portfolio section shows on /work only when this list has entries.
 */
export const portfolio: PortfolioItem[] = [];
