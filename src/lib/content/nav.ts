import {
  SpotDatabase,
  SpotMail,
  SpotOrbit,
  SpotQuestion,
  SpotRocket,
  SpotRupee,
  SpotShield,
  type SpotIcon,
} from "@/components/illustrations/spots";

import { features } from "./features";
import { solutions } from "./solutions";

export type NavLink = { title: string; href: string; description?: string; icon?: SpotIcon };

export const productLinks: NavLink[] = [
  { title: "How it works", href: "/product", description: "From a search to a call, step by step.", icon: SpotRocket },
  { title: "About the data", href: "/data", description: "What a record holds, and what we don't check.", icon: SpotDatabase },
  { title: "Security", href: "/security", description: "How accounts, details and payments are protected.", icon: SpotShield },
  { title: "Pricing", href: "/pricing", description: "Free to search. Pay for the records you unlock.", icon: SpotRupee },
];

export const featureLinks: NavLink[] = features.map((f) => ({
  title: f.name,
  href: `/features/${f.slug}`,
  description: f.short,
  icon: f.icon,
}));

export const solutionLinks: NavLink[] = solutions.map((s) => ({
  title: s.name,
  href: `/solutions/${s.slug}`,
  description: s.short,
  icon: s.icon,
}));

export const companyLinks: NavLink[] = [
  { title: "FAQ", href: "/faq", description: "Straight answers to common questions.", icon: SpotQuestion },
  { title: "About", href: "/about", description: "Our name, and how we think about leads.", icon: SpotOrbit },
  { title: "Contact", href: "/contact", description: "Ask us about Business Data.", icon: SpotMail },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  { title: "Product", links: productLinks },
  { title: "Features", links: featureLinks },
  { title: "Who it's for", links: solutionLinks },
  { title: "Company", links: companyLinks },
];

export const legalLinks: NavLink[] = [
  { title: "Privacy policy", href: "/privacy" },
  { title: "Terms of service", href: "/terms" },
  { title: "Refunds and cancellations", href: "/refunds" },
];
