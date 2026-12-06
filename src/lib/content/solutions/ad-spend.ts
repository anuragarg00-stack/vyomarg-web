import { SpotCoins } from "@/components/illustrations/spots";

import type { Solution } from "../types";

const solution: Solution = {
  slug: "ad-spend",
  quote: "My ads are wasting money",
  name: "Ads wasting money",
  short: "Stop paying for ads that don't bring customers.",
  icon: SpotCoins,
  tone: "mist",
  headline: { text: "Make every ad", emph: "earn its keep" },
  intro:
    "Your ads get clicks, but you can't tell which ones bring customers. We find where the money goes, cut the waste and put your spend behind the ads that bring enquiries and sales.",
  problem: {
    title: "Plenty of clicks, not enough customers",
    body: [
      "Every month the ad bill arrives, and every month it's hard to say what you got for it. The reports show clicks and views, but not which ads brought in paying customers.",
      "So you're stuck: switch the ads off and risk losing the leads you do get, or keep paying and hope it's working.",
    ],
  },
  causes: [
    {
      title: "You can't see what works",
      body: "If tracking is missing or wrong, you can't tell which ads lead to enquiries and sales, so you can't tell which to keep.",
    },
    {
      title: "Ads shown to the wrong people",
      body: "Broad targeting and loose search terms pay for clicks from people who were never going to buy.",
    },
    {
      title: "Clicks sent to the wrong page",
      body: "Ads that lead to your home page, or to a page that doesn't match the ad, lose people before they act.",
    },
    {
      title: "Set up and left alone",
      body: "Campaigns need regular checks. Left alone, they keep spending on ads and audiences that stopped working long ago.",
    },
  ],
  approach: [
    {
      service: "digital-marketing",
      title: "See where the money goes",
      body: "We review your campaigns on Google Ads, Meta Ads (Facebook and Instagram) or LinkedIn Ads, and fix tracking so you can see which ads bring enquiries and sales.",
    },
    {
      service: "digital-marketing",
      title: "Cut what isn't working",
      body: "We pause the ads, audiences and search terms that spend without results, and move the money to the ones that bring customers.",
    },
    {
      service: "web-app-development",
      title: "Send clicks to the right page",
      body: "We build a page for each campaign that matches the ad and makes the next step obvious, so more of the people you pay for get in touch.",
    },
    {
      service: "digital-marketing",
      title: "Report and improve every month",
      body: "Each month you get a clear report on spend, leads and cost per lead, and we keep testing new ads and audiences.",
    },
  ],
  package: "growth-marketing",
  faqs: [
    {
      q: "Which ad platforms do you manage?",
      a: "Google Ads, Meta Ads (Facebook and Instagram) and LinkedIn Ads. We suggest where to spend based on where your buyers are most likely to see you.",
    },
    {
      q: "How much should I spend on ads?",
      a: "It depends on your market and what a new customer is worth to you. We recommend a starting level in your proposal and adjust it as results come in.",
    },
    {
      q: "Do you also handle SEO?",
      a: "Yes. The Growth Marketing Retainer covers ads, SEO (being found in search results without paying for each click), content and reporting, month by month.",
    },
    {
      q: "Do the campaigns stay mine?",
      a: "Yes. You own all the work and intellectual property, including the campaigns, ads and reports, and they stay yours if we stop working together.",
    },
  ],
  seoTitle: "Ads wasting money? Make every ad earn its keep",
  seoDescription:
    "We review your Google Ads, Meta Ads and LinkedIn Ads, fix tracking, cut wasted spend and report every month on leads and cost per lead.",
};

export default solution;
