import { SpotGauge } from "@/components/illustrations/spots";

import type { Solution } from "../types";

const solution: Solution = {
  slug: "stalled-sales",
  quote: "My sales have stalled",
  name: "Sales have stalled",
  short: "Find where deals get stuck and get them moving.",
  icon: SpotGauge,
  tone: "gold",
  headline: { text: "Get your sales", emph: "moving again" },
  intro:
    "Leads come in, but deals slow down, slip or go quiet. We find where they get stuck, fix the process and give your team what it needs to close more of them.",
  problem: {
    title: "Busy, but sales aren't growing",
    body: [
      "Your team is talking to prospects, sending proposals and chasing replies. Yet sales have barely moved, and nobody can quite say why.",
      "Deals sit untouched in inboxes, forecasts feel like guesswork and too many sales still need you in the room. Working harder hasn't changed the result.",
    ],
  },
  causes: [
    {
      title: "No shared way of selling",
      body: "Everyone sells in their own way, so it's hard to see what works, repeat it or teach it to someone new.",
    },
    {
      title: "Deals lost after the first call",
      body: "Nobody owns the next step and nothing reminds them, so promising deals go quiet between meetings.",
    },
    {
      title: "Sales still depend on you",
      body: "Most deals still need the founder, so sales slow down whenever you're busy running the rest of the business.",
    },
    {
      title: "A pitch that's fallen behind",
      body: "Your pitch deck and brochures no longer match what you sell today or the buyers you want to win.",
    },
  ],
  approach: [
    {
      service: "sales-growth",
      title: "Find where deals get stuck",
      body: "We audit how deals move from first contact to signed contract, and show you where they slow down or drop out.",
    },
    {
      service: "sales-growth",
      title: "Agree a clear sales process",
      body: "We set out the stages of a sale, who owns each one and what happens next, then train your team to work that way.",
    },
    {
      service: "sales-growth",
      title: "Let the system do the chasing",
      body: "We set up your CRM (the system that tracks contacts and deals) in HubSpot, Zoho or Salesforce, and automate reminders and routine follow-ups.",
    },
    {
      service: "branding-creative",
      title: "Give your team a stronger pitch",
      body: "We create pitch decks, sales presentations and brochures that show buyers clearly why they should choose you.",
    },
  ],
  package: "growth-audit",
  faqs: [
    {
      q: "What happens in the Free Growth Audit?",
      a: "We look at how you win customers today and suggest where to start.",
    },
    {
      q: "Which CRM do you work with?",
      a: "HubSpot, Zoho and Salesforce. We recommend one based on your team, your sales process and what you already use, then set it up to match how you sell.",
    },
    {
      q: "Can you run our sales until we hire?",
      a: "Yes. A fractional sales and marketing head can lead your sales and marketing part-time, and we can help you hire salespeople when you're ready.",
    },
    {
      q: "How long before sales pick up?",
      a: "That depends on where the problem lies. After the audit we set the timeline in your proposal, and we report on progress as we go.",
    },
  ],
  seoTitle: "Sales stalled? Find where your deals get stuck",
  seoDescription:
    "Find out why deals slow down or go quiet. We fix your sales process, set up a system that chases follow-ups and train your team. Start with a free audit.",
};

export default solution;
