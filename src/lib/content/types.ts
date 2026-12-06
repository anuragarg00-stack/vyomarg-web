import type { SpotIcon, SpotTone } from "@/components/illustrations/spots";

/** A heading whose last words are emphasised. HeadlineText draws it. */
export type Headline = { text: string; emph: string };

export type Faq = { q: string; a: string };

/** A short titled paragraph: a card, a step or a list item with a body. */
export type Point = { title: string; body: string };

export type Tone = Exclude<SpotTone, "white">;

export type ServiceSlug =
  | "lead-generation"
  | "digital-marketing"
  | "branding-creative"
  | "sales-growth"
  | "web-app-development"
  | "ai-automation"
  | "dedicated-teams";

export type SolutionSlug =
  | "more-leads"
  | "stalled-sales"
  | "website-conversion"
  | "ad-spend"
  | "build-software"
  | "use-ai"
  | "team-without-hiring";

export type IndustrySlug =
  | "saas-tech"
  | "ecommerce-d2c"
  | "professional-services"
  | "real-estate"
  | "healthcare-clinics"
  | "manufacturing-b2b";

export type PackageSlug =
  | "growth-audit"
  | "lead-engine"
  | "growth-marketing"
  | "website-launch"
  | "mvp"
  | "ai-starter"
  | "dedicated-team";

/** One service pillar: its page at /services/[slug]. */
export type Service = {
  slug: ServiceSlug;
  /** "Lead Generation": menus, cards and the page's eyebrow. */
  name: string;
  /** "lead generation": the name in the middle of a sentence. */
  inText: string;
  /** One line for menus and cards: the outcome, not the activity. */
  short: string;
  icon: SpotIcon;
  tone: Tone;
  headline: Headline;
  /** The hero's lead paragraph: one or two sentences. */
  intro: string;
  /** The problem it solves, in the client's terms. */
  problem: { title: string; body: string[] };
  /** What's included: one entry per sub-service in the plan, in its order. */
  included: Point[];
  /** Discover, Plan, Build or Launch, Optimise: tailored to this service. */
  process: Point[];
  /** Platforms named in the plan for this service. null when the plan names none. */
  tools: { intro: string; items: string[] } | null;
  /** What the client receives and keeps. */
  deliverables: string[];
  timeline: { title: string; body: string };
  /** The packages shown in the page's price section, in order: at least one. */
  packages: [PackageSlug, ...PackageSlug[]];
  faqs: Faq[];
  /** Pain points this service answers. */
  solutions: SolutionSlug[];
  seoTitle: string;
  seoDescription: string;
};

/** One pain point: its page at /solutions/[slug]. */
export type Solution = {
  slug: SolutionSlug;
  /** The client's words, as in the plan: "I'm not getting enough leads". */
  quote: string;
  /** "Not enough leads": menus and cards. */
  name: string;
  short: string;
  icon: SpotIcon;
  tone: Tone;
  headline: Headline;
  intro: string;
  problem: { title: string; body: string[] };
  /** Why it happens: three or four causes. */
  causes: Point[];
  /** How Vyomarg fixes it: three or four steps, each tied to a service. */
  approach: (Point & { service: ServiceSlug })[];
  package: PackageSlug;
  faqs: Faq[];
  seoTitle: string;
  seoDescription: string;
};

/** One industry: its page at /industries/[slug]. */
export type Industry = {
  slug: IndustrySlug;
  name: string;
  inText: string;
  short: string;
  icon: SpotIcon;
  tone: Tone;
  headline: Headline;
  intro: string;
  /** What makes growth hard in this sector: three points. */
  challenges: Point[];
  /** Where we help: three or four, each tied to a service. */
  help: (Point & { service: ServiceSlug })[];
  solutions: SolutionSlug[];
  faqs: Faq[];
  seoTitle: string;
  seoDescription: string;
};

/** A package. Its starting price, if any, is set in site.ts. */
export type Package = {
  slug: PackageSlug;
  name: string;
  /** The plan's one-line description. */
  summary: string;
  billing: "free" | "monthly" | "project";
  /** Only where the plan gives one ("4–6 weeks"). */
  timeline: string | null;
  includes: string[];
  bestFor: string;
  service: ServiceSlug | null;
  icon: SpotIcon;
  tone: Tone;
};

/** An Insights article at /insights/[slug]. */
export type Article = {
  slug: string;
  title: string;
  /** The browser-tab and search title, when the headline is too long for one (under 50 characters). */
  seoTitle?: string;
  description: string;
  category: string;
  /** Reading time, in minutes. */
  minutes: number;
  /** ISO date. */
  published: string;
  intro: string;
  sections: { heading: string; paragraphs: string[]; list?: string[] }[];
  /** The one thing to remember, shown in a box at the end. */
  takeaway: string;
  service: ServiceSlug;
};
