import { SpotTarget } from "@/components/illustrations/spots";

import type { Solution } from "../types";

const solution: Solution = {
  slug: "more-leads",
  quote: "I'm not getting enough leads",
  name: "Not enough leads",
  short: "Reach the right buyers and book more sales calls.",
  icon: SpotTarget,
  tone: "mist",
  headline: { text: "Find the buyers who", emph: "need what you sell" },
  intro:
    "When new enquiries dry up, it's hard to plan anything. We find the people most likely to buy from you, start conversations with them and book the interested ones into your calendar.",
  problem: {
    title: "Good work, too few enquiries",
    body: [
      "You know you could help more clients. But new enquiries arrive in fits and starts, mostly through referrals, and a quiet month leaves you wondering where the next one will come from.",
      "Perhaps you've tried posting more, buying a list or sending emails yourself. It took hours, brought little back, and the day job soon pulled you away again.",
    ],
  },
  causes: [
    {
      title: "Relying on referrals",
      body: "Word of mouth brings good clients, but you can't switch it on when things go quiet, and it rarely reaches new markets.",
    },
    {
      title: "Reaching the wrong people",
      body: "Lists that don't match who actually buys from you bring few replies, and the replies you do get are often from people who were never going to buy.",
    },
    {
      title: "A message that's easy to ignore",
      body: "If your emails and pages describe what you do, rather than the problem you solve, buyers can't see why they should reply.",
    },
    {
      title: "Leads that go cold",
      body: "Interested people get in touch, but follow-up is slow or patchy, so their interest fades before anyone books a call.",
    },
  ],
  approach: [
    {
      service: "lead-generation",
      title: "Find the right buyers",
      body: "We research and build lists of the companies and people who match your best customers, so every message goes to someone with a reason to listen.",
    },
    {
      service: "lead-generation",
      title: "Start real conversations",
      body: "We run cold email, in line with GDPR (Europe's data protection law) and CAN-\u2060SPAM (the US law on commercial email), and LinkedIn outreach. Every email has a clear way to opt out, and anyone who says no isn't contacted again.",
    },
    {
      service: "lead-generation",
      title: "Book the interested ones",
      body: "We check each reply is a good fit, book the right ones into your calendar and keep the rest warm through your CRM, the system that tracks your contacts and deals.",
    },
    {
      service: "digital-marketing",
      title: "Be found by buyers who search",
      body: "Where it suits your market, we add Google Ads or SEO (being found in search results), so buyers who are already searching can find you.",
    },
  ],
  package: "lead-engine",
  faqs: [
    {
      q: "Can you guarantee a number of leads?",
      a: "No. Results depend on your market, your offer and your price, so any fixed number would be a guess. What we do is report every month on messages sent, replies, meetings booked and cost per lead.",
    },
    {
      q: "How do you run cold email?",
      a: "We run cold email in line with GDPR and CAN-\u2060SPAM. Every email has a clear way to opt out, and anyone who opts out isn't emailed again.",
    },
    {
      q: "How soon will I see booked meetings?",
      a: "It depends on your market and how long your buyers take to decide, so we set the timeline in your proposal. The Lead Engine runs monthly, and each month's report shows what was sent, the replies and the meetings booked.",
    },
    {
      q: "Who owns the lists and messages?",
      a: "You do. You own all the work we do for you, including the prospect lists, the emails and your CRM set-up.",
    },
  ],
  seoTitle: "Not getting enough leads? Reach the right buyers",
  seoDescription:
    "Find the buyers most likely to need you, start conversations with them and book the interested ones into your calendar, with a clear report every month.",
};

export default solution;
