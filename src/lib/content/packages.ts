import { SpotBrowser, SpotChip, SpotMegaphone, SpotRocket, SpotSearch, SpotTarget, SpotTeam } from "@/components/illustrations/spots";
import { priceText, siteConfig, type Currency } from "@/lib/site";
import { listText } from "@/lib/utils";

import type { Package, PackageSlug } from "./types";

/**
 * Every package, in the order they are shown. Starting prices are not set here:
 * they live in site.ts, and a package without one shows no price.
 */
export const packages: Package[] = [
  {
    slug: "lead-engine",
    name: "Lead Engine",
    summary: "Monthly outreach to new prospects, with appointments booked and clear reporting.",
    billing: "monthly",
    timeline: null,
    includes: [
      "Prospect list building and research",
      "Cold email outreach, run in line with GDPR and CAN-\u2060SPAM, with a clear way to opt out in every email",
      "LinkedIn outreach",
      "Lead qualification",
      "Appointment setting with interested prospects",
      "A monthly report on leads, meetings booked and cost per lead",
    ],
    bestFor: "Businesses that sell to other businesses and want more meetings with the right buyers.",
    service: "lead-generation",
    icon: SpotTarget,
    tone: "mist",
  },
  {
    slug: "growth-marketing",
    name: "Growth Marketing Retainer",
    summary: "Ads, search engine optimisation (SEO), content and reporting, managed every month.",
    billing: "monthly",
    timeline: null,
    includes: [
      "Ad campaigns on Google Ads, Meta Ads (Facebook and Instagram) or LinkedIn Ads",
      "SEO, including visibility in AI search",
      "Content for your website and social media",
      "Improvements to the pages your ads and search send people to",
      "A monthly report on spend, leads and cost per lead",
    ],
    bestFor: "Businesses that want their ads, search and content run by one team, with clear monthly reports.",
    service: "digital-marketing",
    icon: SpotMegaphone,
    tone: "gold",
  },
  {
    slug: "website-launch",
    name: "Website Launch",
    summary: "Your website designed and built, with search engine optimisation (SEO) basics, in 4–\u20606 weeks.",
    billing: "project",
    timeline: "4–6 weeks",
    includes: [
      "Design of your business website",
      "Built on WordPress or Webflow",
      "SEO basics, set up from the start",
      "You own all the work we produce, including the design",
    ],
    bestFor: "Businesses that need a new website, or a rebuild of the one they have.",
    service: "web-app-development",
    icon: SpotBrowser,
    tone: "blush",
  },
  {
    slug: "mvp",
    name: "MVP in 8–12 Weeks",
    summary: "The first working version of your app or software-as-a-service (SaaS) product, built for startups.",
    billing: "project",
    timeline: "8–12 weeks",
    includes: [
      "A plan for your minimum viable product (MVP): the core features your first version needs",
      "Design and build of a web app, SaaS product or mobile app for iOS and Android",
      "Launch to your first users",
      "You own all the work we produce, including the code and its intellectual property (IP)",
    ],
    bestFor: "Startups that want a first version of their product in front of real users.",
    service: "web-app-development",
    icon: SpotRocket,
    tone: "mist",
  },
  {
    slug: "ai-starter",
    name: "AI Starter",
    summary: "An AI audit, one chatbot or automation, and training for your team.",
    billing: "project",
    timeline: null,
    includes: [
      "An audit of where AI could save your team time",
      "One chatbot for your website or WhatsApp, or one automation built with Zapier, Make or n8n",
      "Set up so a person checks its work wherever a mistake would matter",
      "Training for your team on using it day to day",
    ],
    bestFor: "Businesses that want to try AI on one real task before doing more.",
    service: "ai-automation",
    icon: SpotChip,
    tone: "gold",
  },
  {
    slug: "dedicated-team",
    name: "Dedicated Team",
    summary: "Remote developers, marketers, designers or virtual assistants, dedicated or part-time, by the month.",
    billing: "monthly",
    timeline: null,
    includes: [
      "Remote developers, marketers, designers or virtual assistants",
      "Dedicated or part-time, to suit your workload",
      "Billed monthly, without hiring full-time",
      "Working hours that overlap with US, UK or Australian time zones",
      "You own all the work they produce",
    ],
    bestFor: "Businesses that need skilled people every month without hiring full-time.",
    service: "dedicated-teams",
    icon: SpotTeam,
    tone: "blush",
  },
  {
    slug: "growth-audit",
    name: "Free Growth Audit",
    summary: "A free call where we look at how you win customers today and suggest where to start.",
    billing: "free",
    timeline: null,
    // The one description of what the audit covers: /growth-audit lists these.
    includes: [
      "A free call about how you win customers today",
      "A look at your marketing and your website",
      "A look at your sales process and the tools you use",
      "Our suggestions for where to start",
    ],
    bestFor: "Businesses that aren't sure yet which service they need.",
    service: null,
    icon: SpotSearch,
    tone: "mist",
  },
];

export function getPackage(slug: string): Package | undefined {
  return packages.find((item) => item.slug === slug);
}

/** A package that must exist. Content refers to packages by slug. */
export function packageBySlug(slug: PackageSlug): Package {
  const found = getPackage(slug);
  if (!found) throw new Error(`No package called ${slug}`);
  return found;
}

const CURRENCY_NAME: Record<Exclude<Currency, "USD">, string> = {
  GBP: "British pounds (GBP)",
  EUR: "euros (EUR)",
  AUD: "Australian dollars (AUD)",
};

/**
 * One sentence on the currency we price in, for the FAQ and How we work. Until
 * a paid package has a published starting price, it says only that proposals
 * are in US dollars; after that it names just the currencies actually set.
 */
export function currencyNote(): string {
  const priced = packages.filter((p) => p.billing !== "free" && priceText(p.slug, p.billing).known);
  if (priced.length === 0) return "Prices are quoted in US dollars in your proposal.";
  const others = (Object.keys(CURRENCY_NAME) as (keyof typeof CURRENCY_NAME)[]).filter((c) =>
    priced.some((p) => (siteConfig.prices[p.slug][c] ?? 0) > 0),
  );
  if (others.length === 0) return "Prices are in US dollars (USD).";
  return `Prices are in US dollars (USD), with ${listText(others.map((c) => CURRENCY_NAME[c]), "or")} shown where it helps.`;
}
