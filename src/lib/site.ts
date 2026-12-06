/**
 * Site-wide settings. Everything a launch needs to change (addresses, links,
 * booking, prices, badges) lives here.
 *
 * Anything not yet confirmed by the owner is deliberately empty, and an empty
 * value hides its line, button or section. The site must never show invented
 * details: fill a value in and it appears.
 */

<<<<<<< HEAD
import type { PackageSlug } from "@/lib/content/types";
=======
import { credits, formatNumber } from "./utils";
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830

const trimSlash = (value: string) => value.replace(/\/+$/, "");

export type Currency = "USD" | "GBP" | "EUR" | "AUD";

/** A package's starting price in each currency. USD leads; the others show when set. */
export type Price = Partial<Record<Currency, number>>;

type SiteConfig = {
  name: string;
  /** The night colour (night-950 in brand.css), for the browser's bar on phones. */
  themeColor: string;
  title: string;
  description: string;
  url: string;
  locale: string;
  contact: { email: string; phone: string; whatsapp: string; address: string };
  /**
   * A Calendly or Cal.com scheduling link. When set, "Book a call" pages offer
   * the calendar (loaded only when the visitor asks for it). When empty, they
   * show a request form instead.
   */
  bookingUrl: string;
  /**
   * A separate scheduling link for the Free Growth Audit, so audit bookings
   * arrive as their own event type. Falls back to `bookingUrl` when empty.
   */
  auditBookingUrl: string;
  /** Working hours as you want them shown, e.g. "Monday to Friday, 8am to 6pm UK time". */
  hours: string;
  social: { linkedin: string; x: string; instagram: string; youtube: string; upwork: string; clutch: string };
  /** The legal entity named in the copyright line and the legal pages. */
  legalName: string;
  /** The person or address that answers privacy requests. */
  privacyContact: string;
  /**
   * Badges you genuinely hold, such as an Upwork or Clutch profile or a Google or
   * Meta partner listing. Each needs a link to the public proof.
   */
  badges: { name: string; href: string }[];
  /** Payment methods you can actually take, e.g. ["Stripe", "PayPal", "Wise"]. */
  payments: string[];
  /**
   * A Google Analytics measurement ID. Empty means no analytics and no cookies,
   * so no cookie banner. When set, analytics loads only after the visitor agrees.
   */
  analyticsId: string;
  /** Starting prices. A package with no USD price shows "Priced after a free call". */
  prices: Record<PackageSlug, Price>;
  /**
   * Set to true once the owner confirms the story of the name (vyoma = sky,
   * marg = path). Until then the About page leaves that section out.
   */
  nameMeaningConfirmed: boolean;
};

export const siteConfig: SiteConfig = {
<<<<<<< HEAD
  name: "Vyomarg",
  themeColor: "#050a30",
  title: "Vyomarg | More leads, more sales and better technology",
=======
  name: "Business Data",
  themeColor: "#130b2e",
  title: "Business Data | Find the companies worth calling",
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
  description:
    "We help businesses get more leads, more sales and better technology, from marketing to apps to AI. One team, on hours overlapping the US, UK and Australia.",
  /** This website's public address: canonical URLs, sitemap, Open Graph. */
  url: trimSlash(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3500"),
  locale: "en_GB",

  /** Shown in the footer and on /contact when set. `whatsapp` is digits only, with the country code. */
  contact: { email: "", phone: "", whatsapp: "", address: "" },
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "",
  auditBookingUrl: process.env.NEXT_PUBLIC_AUDIT_BOOKING_URL || process.env.NEXT_PUBLIC_BOOKING_URL || "",
  hours: "",

  /** A footer icon appears for each profile that has a URL. */
  social: { linkedin: "", x: "", instagram: "", youtube: "", upwork: "", clutch: "" },

  legalName: "",
  privacyContact: "",
  badges: [],
  payments: [],
  analyticsId: process.env.NEXT_PUBLIC_GA_ID || "",

  prices: {
    "growth-audit": { USD: 0 },
    "lead-engine": {},
    "growth-marketing": {},
    "website-launch": {},
    mvp: {},
    "ai-starter": {},
    "dedicated-team": {},
  },

  nameMeaningConfirmed: false,
};

/** Routes whose hero is the night sky, so the header starts in its light-on-dark state. */
export const DARK_HERO_ROUTES = new Set(["/", "/services", "/book", "/growth-audit"]);

<<<<<<< HEAD
/** The scheduling link for a kind of booking: the audit has its own when set. */
export function bookingUrlFor(kind: "call" | "audit"): string {
  return kind === "audit" ? siteConfig.auditBookingUrl : siteConfig.bookingUrl;
=======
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
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
}

/**
 * The company behind a scheduling link, for the privacy and cookie policies:
 * "Calendly", "Cal.com", or the link's own host name.
 */
export function bookingProvider(url: string = siteConfig.bookingUrl): string {
  let host = "";
  try {
    host = new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "our booking provider";
  }
  if (/(^|\.)calendly\.com$/.test(host)) return "Calendly";
  if (/(^|\.)cal\.(com|eu)$/.test(host)) return "Cal.com";
  return host;
}

/** The WhatsApp chat link, or nothing when no number is set. */
export function whatsappUrl(text?: string): string {
  const digits = siteConfig.contact.whatsapp.replace(/\D/g, "");
  if (!digits) return "";
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

const SYMBOL: Record<Currency, string> = { USD: "$", GBP: "£", EUR: "€", AUD: "A$" };
const ORDER: Currency[] = ["USD", "GBP", "EUR", "AUD"];

/** An amount with its symbol: 2500 → "$2,500". */
export function formatMoney(amount: number, currency: Currency): string {
  return `${SYMBOL[currency]}${new Intl.NumberFormat("en-GB", { maximumFractionDigits: 0 }).format(amount)}`;
}

export type PriceText = {
  /** "Free", "From $2,500" or "Priced after a free call". */
  main: string;
  /** "/month" for retainers with a price, or nothing. */
  per: string;
  /** The same starting price in the other currencies that are set: "£2,000/month · €2,300/month". */
  others: string;
  /** True when the owner has published a starting price (or the package is free). */
  known: boolean;
};

/** A package's price as the site shows it. Never invents a figure: unset prices say so. */
export function priceText(slug: PackageSlug, billing: "free" | "monthly" | "project"): PriceText {
  if (billing === "free") return { main: "Free", per: "", others: "", known: true };
  const price = siteConfig.prices[slug];
  // A paid package entered as 0 is treated as not yet priced, never as free.
  const set = (c: Currency) => typeof price[c] === "number" && (price[c] as number) > 0;
  if (!set("USD")) return { main: "Priced after a free call", per: "", others: "", known: false };
  const per = billing === "monthly" ? "/month" : "";
  const others = ORDER.slice(1)
    .filter(set)
    .map((c) => `${formatMoney(price[c] as number, c)}${per}`)
    .join(" · ");
  return { main: `From ${formatMoney(price.USD as number, "USD")}`, per, others, known: true };
}
