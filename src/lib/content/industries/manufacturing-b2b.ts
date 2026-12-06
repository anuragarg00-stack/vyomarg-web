import { SpotFactory } from "@/components/illustrations/spots";
import type { Industry } from "../types";

const industry: Industry = {
  slug: "manufacturing-b2b",
  name: "Manufacturing and B2B",
  inText: "manufacturers and companies that sell to businesses",
  short: "More conversations with buyers, and a sales process that keeps up.",
  icon: SpotFactory,
  tone: "blush",
  headline: { text: "Reach new buyers and", emph: "keep orders coming in" },
  intro:
    "We help manufacturers and business-to-business (B2B) companies reach new buyers, run a clearer sales process and cut manual work with software that fits.",
  challenges: [
    {
      title: "Long sales, many decision-makers",
      body: "Several people sign off on each purchase and deals take time, so leads slip away without steady follow-up.",
    },
    {
      title: "Relying on a few accounts",
      body: "When a handful of customers bring in most of the work, losing one hurts, yet there's rarely time to find new ones.",
    },
    {
      title: "Spreadsheets and old systems",
      body: "Quotes, orders and customer details sit in spreadsheets, inboxes and older systems, which slows sales and makes mistakes easy.",
    },
  ],
  help: [
    {
      title: "Reach the right buyers",
      body: "We build researched prospect lists, run LinkedIn and cold email outreach in line with GDPR and CAN-\u2060SPAM, and set up meetings with buyers. Every email has a clear way to opt out.",
      service: "lead-generation",
    },
    {
      title: "A sales process that keeps up",
      body: "We audit how you sell, then set up a CRM (the system that tracks contacts and deals) in HubSpot, Zoho or Salesforce, so every lead and quote is followed up.",
      service: "sales-growth",
    },
    {
      title: "Clear sales material",
      body: "Brochures, sales collateral, pitch decks and presentations that explain what you make clearly to every person involved in the decision.",
      service: "branding-creative",
    },
    {
      title: "Software that fits how you work",
      body: "Custom software, CRM and ERP (the system that runs orders, stock and production), built around the way your business works.",
      service: "web-app-development",
    },
  ],
  solutions: ["more-leads", "stalled-sales", "build-software"],
  faqs: [
    {
      q: "How do you find buyers for a specialist product?",
      a: "We research prospect lists by industry, company and role, then reach them through LinkedIn and cold email. Outreach is run in line with GDPR and CAN-\u2060SPAM, and every email has a clear way to opt out.",
    },
    {
      q: "Can you build software for our orders and stock?",
      a: "Yes. We build custom software, CRM and ERP systems shaped around how you work. Scope and timeline are set in your proposal.",
    },
    {
      q: "Can you make our brochures and presentations?",
      a: "Yes. Our Branding & Creative service covers brochures, sales collateral, pitch decks and sales presentations, designed for your buyers.",
    },
    {
      q: "How do engagements work?",
      a: "As a fixed project, a monthly retainer or a dedicated team. We suggest the right one after a Free Growth Audit or a first call.",
    },
  ],
  seoTitle: "Leads and sales for manufacturing and B2B firms",
  seoDescription:
    "Reach new buyers, follow every lead and quote up, and replace spreadsheets with software that fits. Growth for manufacturers and B2B companies.",
};

export default industry;
