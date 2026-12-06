/**
 * Site-wide settings. Everything a launch needs to change (addresses, links,
 * contact details, prices) lives here.
 *
 * Contact details, social profiles and the legal name are deliberately empty:
 * none have been approved yet, and the site must not show invented ones. An
 * empty value hides its line or icon; fill it in and it appears.
 */

import { credits, formatNumber } from "./utils";

const trimSlash = (value: string) => value.replace(/\/+$/, "");

type SiteConfig = {
  name: string;
  /** The night colour (night-950 in brand.css), for the browser's bar on phones. */
  themeColor: string;
  title: string;
  description: string;
  url: string;
  appUrl: string;
  apiBaseUrl: string;
  locale: string;
  contact: { email: string; phone: string; whatsapp: string; address: string };
  social: { linkedin: string; x: string; youtube: string; instagram: string };
  legalName: string;
  /** The person who answers privacy questions and grievances (DPDP Act). */
  grievanceOfficer: { name: string; email: string };
};

export const siteConfig: SiteConfig = {
  name: "Business Data",
  themeColor: "#130b2e",
  title: "Business Data | Find the companies worth calling",
  description:
    "Search company records with filters for Indian cities and industries, compare four scores, and pay only for the records you unlock.",
  /** This website's public address: canonical URLs, sitemap, Open Graph. */
  url: trimSlash(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3400"),
  /** The console ("Sign in"). */
  appUrl: trimSlash(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  /**
   * The API the sign-up form posts to. When a production build has none, the
   * form is replaced by a link to the console's own sign-up page.
   */
  apiBaseUrl: trimSlash(
    process.env.NEXT_PUBLIC_API_BASE_URL ||
      (process.env.NODE_ENV === "development" ? "http://localhost:8000/api/v1" : ""),
  ),
  locale: "en_IN",

  /** Shown in the footer and on /contact when set. `whatsapp` is digits only, with the country code. */
  contact: { email: "", phone: "", whatsapp: "", address: "" },

  /** A footer icon appears for each profile that has a URL. */
  social: { linkedin: "", x: "", youtube: "", instagram: "" },

  /** The legal entity named in the copyright line and the legal pages. */
  legalName: "",

  grievanceOfficer: { name: "", email: "" },
};

export const signInUrl = `${siteConfig.appUrl}/login`;
export const registerUrl = `${siteConfig.appUrl}/register`;

/**
 * Prices, as the backend ships them (app/core/config.py). The Super Admin can
 * change these under Admin → Credit Settings, and the console always charges
 * its own live values. If they change there, change them here too. Then change
 * `PRICE` at the top of tools/screens/mock-api.mjs, take all the product pictures
 * again, update the numbers in their alt text in src/lib/content/screens.ts, and
 * remake public/og.png.
 *
 * Not `as const`: the site must still build when viewing and downloading cost
 * different amounts, or when a rate isn't a whole number.
 */
export const pricing = {
  creditsPerInr: 1,
  creditsPerView: 1,
  creditsPerDownload: 1,
  minRechargeInr: 100,
  maxRechargeInr: 500_000,
  /** The shortcut amounts on the console's Add Credits page, in rupees. */
  quickAmounts: [100, 500, 1000, 2500, 5000, 10_000],
};

/** True when viewing and downloading a new record cost the same. */
export const samePrice = pricing.creditsPerView === pricing.creditsPerDownload;

/** The price of one new record: "1 credit", or "1 to 2 credits" if viewing and downloading differ. */
export function recordPriceText(): string {
  const low = Math.min(pricing.creditsPerView, pricing.creditsPerDownload);
  const high = Math.max(pricing.creditsPerView, pricing.creditsPerDownload);
  return samePrice ? credits(low) : `${formatNumber(low)} to ${credits(high)}`;
}

/**
 * The credits needed to unlock this many new records. The app reveals one record
 * at a time, so unlocking many at once means downloading them.
 */
export function recordCredits(records: number): number {
  return records * pricing.creditsPerDownload;
}

/** The whole-rupee amount to add for this many new records. */
export function recordCost(records: number): number {
  return Math.ceil(recordCredits(records) / pricing.creditsPerInr);
}

/** Routes whose hero is the night sky, so the header starts in its light-on-dark state. */
export const DARK_HERO_ROUTES = new Set(["/", "/product", "/pricing", "/signup"]);
