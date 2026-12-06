import {
  SpotBook,
  SpotCalendar,
  SpotChat,
  SpotCoins,
  SpotCompass,
  SpotOrbit,
  SpotQuestion,
  SpotTelescope,
  type SpotIcon,
} from "@/components/illustrations/spots";

import { industries } from "./industries";
import { services } from "./services";
import { solutions } from "./solutions";

export type NavLink = { title: string; href: string; description?: string; icon?: SpotIcon };

export const serviceLinks: NavLink[] = services.map((s) => ({
  title: s.name,
  href: `/services/${s.slug}`,
  description: s.short,
  icon: s.icon,
}));

export const solutionLinks: NavLink[] = solutions.map((s) => ({
  title: s.name,
  href: `/solutions/${s.slug}`,
  description: s.short,
  icon: s.icon,
}));

export const industryLinks: NavLink[] = industries.map((i) => ({
  title: i.name,
  href: `/industries/${i.slug}`,
  description: i.short,
  icon: i.icon,
}));

/** The overview page of each menu, linked after that menu's own pages. */
export const overviewLinks = {
  services: { title: "All services", href: "/services" },
  solutions: { title: "All solutions", href: "/solutions" },
  industries: { title: "All industries", href: "/industries" },
} as const satisfies Record<string, NavLink>;

export const companyLinks: NavLink[] = [
<<<<<<< HEAD
  { title: "About us", href: "/about", description: "Who we are, and what our name means.", icon: SpotOrbit },
  { title: "How we work", href: "/how-we-work", description: "Our process, time zones, reporting and contracts.", icon: SpotCompass },
  { title: "Packages", href: "/packages", description: "Starting points for each kind of work.", icon: SpotCoins },
  { title: "FAQ", href: "/faq", description: "Straight answers before you book a call.", icon: SpotQuestion },
  { title: "Contact", href: "/contact", description: "Send us a message.", icon: SpotChat },
=======
  { title: "FAQ", href: "/faq", description: "Straight answers to common questions.", icon: SpotQuestion },
  { title: "About", href: "/about", description: "Our name, and how we think about leads.", icon: SpotOrbit },
  { title: "Contact", href: "/contact", description: "Ask us about Business Data.", icon: SpotMail },
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
];

/** Links that sit in the bar on their own, between the menus. */
export const topLinks: NavLink[] = [
  { title: "Our Work", href: "/work", icon: SpotTelescope },
  { title: "Insights", href: "/insights", icon: SpotBook },
];

export const bookLink: NavLink = { title: "Book a call", href: "/book", icon: SpotCalendar };

/** Footer columns. A column with an overview page links its title there. */
export const footerColumns: { title: string; href?: string; links: NavLink[] }[] = [
  { title: "Services", href: overviewLinks.services.href, links: serviceLinks },
  { title: "Solutions", href: overviewLinks.solutions.href, links: solutionLinks },
  { title: "Industries", href: overviewLinks.industries.href, links: industryLinks },
  {
    title: "Company",
    links: [...companyLinks, ...topLinks, { title: "Free Growth Audit", href: "/growth-audit" }],
  },
];

export const legalLinks: NavLink[] = [
  { title: "Privacy policy", href: "/privacy" },
  { title: "Cookie policy", href: "/cookies" },
  { title: "Terms of service", href: "/terms" },
  { title: "Refund policy", href: "/refunds" },
];
