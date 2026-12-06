import { SpotHandshake } from "@/components/illustrations/spots";
import type { Industry } from "../types";

const industry: Industry = {
  slug: "professional-services",
  name: "Professional services",
  inText: "professional services firms",
  short: "A steady flow of good-fit clients, not just referrals.",
  icon: SpotHandshake,
  tone: "blush",
  headline: { text: "Win good clients", emph: "beyond referrals" },
  intro:
    "We help consultancies, accountants, agencies and other advisory firms win clients beyond referrals, show their expertise clearly and spend less time on paperwork.",
  challenges: [
    {
      title: "Growth depends on referrals",
      body: "New work often comes through people you already know, which is welcome but hard to plan around or grow on purpose.",
    },
    {
      title: "Expertise is hard to show",
      body: "You sell knowledge and judgement, which is harder to show on a website or in a proposal than a product is.",
    },
    {
      title: "The same people sell and deliver",
      body: "The people who win the work also do it, so finding new clients stops whenever a project gets busy.",
    },
  ],
  help: [
    {
      title: "Meetings with the right people",
      body: "We research prospects, run LinkedIn and cold email outreach in line with GDPR and CAN-\u2060SPAM, and book meetings for you. Every email has a clear way to opt out.",
      service: "lead-generation",
    },
    {
      title: "Show what you know",
      body: "Brand identity, pitch decks, sales presentations and brochures that make your expertise easy to understand and easy to pass on.",
      service: "branding-creative",
    },
    {
      title: "Keep selling when you're busy",
      body: "We design your sales process, set up a CRM (the system that tracks contacts and deals) in HubSpot, Zoho or Salesforce, or provide a part-time sales and marketing head.",
      service: "sales-growth",
    },
    {
      title: "Less time on paperwork",
      body: "AI that reads, sorts and summarises documents, and an internal assistant that answers questions from your own files. A person checks its work where mistakes would matter.",
      service: "ai-automation",
    },
  ],
  solutions: ["more-leads", "stalled-sales", "use-ai"],
  faqs: [
    {
      q: "Will outreach harm our reputation?",
      a: "Outreach goes only to people researched for fit and is run in line with GDPR and CAN-\u2060SPAM. Every email has a clear way to opt out.",
    },
    {
      q: "Can AI work with confidential client documents?",
      a: "Only the documents you choose to share. An NDA (non-disclosure agreement) is available on request, and a person checks the AI's work wherever mistakes would matter.",
    },
    {
      q: "Can we have a sales lead without a full-time hire?",
      a: "Yes. A fractional sales and marketing head works with you part-time to plan and run your sales and marketing.",
    },
    {
      q: "Where do we start?",
      a: "With a Free Growth Audit. We look at how you win work today and suggest where to begin.",
    },
  ],
  seoTitle: "Client growth for professional services firms",
  seoDescription:
    "Win clients beyond referrals with outreach, clear sales material, a sales process that keeps going and AI for paperwork. For professional services firms.",
};

export default industry;
