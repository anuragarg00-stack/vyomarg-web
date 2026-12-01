/**
 * Site-wide settings. Everything a launch needs to change (addresses, links,
 * contact details, prices) lives here.
 *
 * Contact details, social profiles and the legal name are deliberately empty:
 * none have been approved yet, and the site must not show invented ones. An
 * empty value hides its line or icon; fill it in and it appears.
 */

const trimSlash = (value: string) => value.replace(/\/+$/, "");

type SiteConfig = {
  name: string;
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
  name: "Vyomarg",
  title: "Vyomarg | Find the companies worth calling",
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
 * its own live values. If they change there, change them here too, and take new
 * product screens: the pictures show a price of 1 credit per record.
 */
export const pricing = {
  creditsPerInr: 1,
  creditsPerView: 1,
  creditsPerDownload: 1,
  minRechargeInr: 100,
  maxRechargeInr: 500_000,
  /** The shortcut amounts on the console's Add Credits page, in rupees. */
  quickAmounts: [100, 500, 1000, 2500, 5000, 10_000],
} as const;

/** The rupee price of unlocking this many new records. */
export function recordCost(records: number): number {
  return Math.ceil((records * pricing.creditsPerView) / pricing.creditsPerInr);
}

/** Routes whose hero is the night sky, so the header starts in its light-on-dark state. */
export const DARK_HERO_ROUTES = new Set(["/", "/product", "/pricing", "/signup"]);
