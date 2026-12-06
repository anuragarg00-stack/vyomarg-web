import { SpotMegaphone } from "@/components/illustrations/spots";
import type { Service } from "../types";

const service: Service = {
  slug: "digital-marketing",
  name: "Digital Marketing",
  inText: "digital marketing",
  short: "More customers from the money you spend online.",
  icon: SpotMegaphone,
  tone: "gold",
  headline: { text: "Marketing that brings in", emph: "paying customers" },
  intro:
    "We run your ads, search, social media, content and email as one plan. Every month you see which channels bring in customers and what each one costs.",
  problem: {
    title: "You're spending, but can't see what's working",
    body: [
      "Your ads, posts and emails are all running, but nobody can tell you which ones bring in customers. Clicks and likes go up while enquiries stay the same.",
      "Each channel is handled by a different person, so nothing joins up. Money goes on ads that don't turn into sales, and the channels that do work never get the attention they deserve.",
    ],
  },
  included: [
    {
      title: "Google Ads",
      body: "We build and manage pay-per-click (PPC) campaigns on Google Ads, so you appear when people search for what you sell. We keep refining keywords, ads and bids to cut wasted spend.",
    },
    {
      title: "Facebook and Instagram ads",
      body: "We create and run Meta Ads on Facebook and Instagram that reach the people most likely to buy, and test different ads and audiences to find what works.",
    },
    {
      title: "LinkedIn ads",
      body: "We run LinkedIn Ads that put your offer in front of decision-makers by job title, company and industry, which suits business-to-business sales.",
    },
    {
      title: "Search and AI visibility",
      body: "We work on your search engine optimisation (SEO) so buyers find you in search results, and help you appear in answers from AI search tools.",
    },
    {
      title: "Social media marketing",
      body: "We plan and run your social media so your brand shows up consistently where your buyers spend time, with posts that build trust and bring people to your site.",
    },
    {
      title: "Content marketing",
      body: "We write articles, guides and posts that answer your buyers' questions, so they find you while they research and trust you when they're ready to buy.",
    },
    {
      title: "Email marketing and automation",
      body: "We write and automate emails to people who've chosen to hear from you, from welcome emails to follow-ups, so leads keep moving towards a sale.",
    },
    {
      title: "Turning visits into enquiries",
      body: "We study how visitors use your site and landing pages, then test changes that help more of them enquire or buy. This is conversion rate optimisation (CRO).",
    },
    {
      title: "Analytics and reporting",
      body: "We track what each channel costs and what it brings in, and send you a clear monthly report in plain English, so you always know where your money goes.",
    },
  ],
  process: [
    {
      title: "Discover",
      body: "We look at your current ads, website, search presence and numbers to see where money is being wasted and where the best openings are.",
    },
    {
      title: "Plan",
      body: "We agree your goals and a monthly plan: which channels to use, how much to spend on each, what content to create and how we'll measure results.",
    },
    {
      title: "Launch",
      body: "We set up and launch the campaigns, content and emails, with tracking in place so you can see where your enquiries come from.",
    },
    {
      title: "Optimise",
      body: "Every month we move money towards what works, cut what doesn't, test new ideas and report the results to you.",
    },
  ],
  tools: {
    intro: "We plan and manage paid campaigns on these platforms, and choose the mix that suits your buyers.",
    items: ["Google Ads", "Meta Ads (Facebook and Instagram)", "LinkedIn Ads"],
  },
  deliverables: [
    "A marketing plan with goals, channels and monthly ad spend",
    "Campaigns on Google Ads, Meta Ads and LinkedIn Ads, in ad accounts you own",
    "Search improvements that help buyers and AI tools find you",
    "Articles, social posts and automated emails written for your buyers",
    "Tested changes that turn more visits into enquiries",
    "Tracking that shows which channels bring in leads",
    "A monthly report on spend, leads and cost per lead",
  ],
  timeline: {
    title: "How each month works",
    body: "Digital marketing runs as a monthly retainer, an ongoing service paid by the month. Each month we run and refine your campaigns, publish content and report to you, then agree the next month's priorities.",
  },
  packages: ["growth-marketing"],
  faqs: [
    {
      q: "How much should I spend on ads?",
      a: "It depends on your market, your goals and what a new customer is worth to you. We recommend a starting spend in your proposal and adjust it as the results come in.",
    },
    {
      q: "Can you get us to the top of search results?",
      a: "No one can promise that. Search engines and AI tools decide what they show, so we do the work that makes you easier to find, and report every month on how your visibility changes.",
    },
    {
      q: "What is AI search visibility?",
      a: "Many people now ask AI assistants for recommendations instead of searching through links. We shape your content so these tools understand what you offer and are more likely to mention you. You may see it called AEO (answer engine optimisation) or GEO (generative engine optimisation).",
    },
    {
      q: "Which channels should I use?",
      a: "That depends on where your buyers are. Business buyers are often easier to reach on LinkedIn, consumers on Facebook and Instagram, and Google Ads reaches people already searching. We recommend a mix after the Discover step.",
    },
    {
      q: "Do I keep my ad accounts and content?",
      a: "Yes. Your ad accounts, tracking, content and reports belong to you, as does all the work we do for you.",
    },
  ],
  solutions: ["ad-spend", "more-leads", "website-conversion"],
  seoTitle: "Digital marketing that brings in paying customers",
  seoDescription:
    "Google, Meta and LinkedIn ads, search, social, content and email run as one plan, with a clear monthly report on what each channel costs and brings in.",
};

export default service;
