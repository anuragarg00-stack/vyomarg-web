import { SpotHouse } from "@/components/illustrations/spots";
import type { Industry } from "../types";

const industry: Industry = {
  slug: "real-estate",
  name: "Real estate",
  // A non-breaking space keeps "real estate" on one line in the heading.
  inText: "real\u00a0estate businesses",
  short: "More enquiries from serious buyers, and a clear way to follow each one up.",
  icon: SpotHouse,
  tone: "mist",
  headline: { text: "Turn property enquiries into", emph: "viewings and sales" },
  intro:
    "We help real estate agencies, brokers and property developers bring in enquiries, answer them quickly and follow each one up until it becomes a viewing or a clear no.",
  challenges: [
    {
      title: "Enquiries go cold quickly",
      body: "Buyers and tenants often contact several agents at once, so a slow reply can lose them to whoever answers first.",
    },
    {
      title: "Every listing looks alike",
      body: "Property portals show your listings beside everyone else's, which makes it hard to stand out or build a name of your own.",
    },
    {
      title: "Housing ads have extra rules",
      body: "Ad platforms have extra rules for housing ads, so campaigns need planning around them from the start.",
    },
  ],
  help: [
    {
      title: "Ads planned around the rules",
      body: "We run Google Ads and Meta Ads for your listings and your agency, planned around the platforms' rules for housing ads, and report on what each enquiry costs.",
      service: "digital-marketing",
    },
    {
      title: "Answers at any hour",
      body: "An AI chatbot on your website or WhatsApp answers common questions, collects contact details and passes serious buyers to your team. A person checks its work where mistakes would matter.",
      service: "ai-automation",
    },
    {
      title: "Every enquiry followed up",
      body: "We set up a CRM (the system that tracks contacts and deals) in HubSpot, Zoho or Salesforce, with automatic reminders, so every enquiry is logged and followed up.",
      service: "sales-growth",
    },
    {
      title: "A website built for enquiries",
      body: "A business website on WordPress or Webflow, with clear property pages and enquiry forms that work on any phone.",
      service: "web-app-development",
    },
  ],
  solutions: ["more-leads", "ad-spend", "use-ai"],
  faqs: [
    {
      q: "Can you run ads for our listings?",
      a: "Yes. Ad platforms have extra rules for housing ads, and we plan your campaigns around them from the start.",
    },
    {
      q: "Can a chatbot handle property enquiries?",
      a: "It can answer common questions about a property and how to book a viewing, on your website or WhatsApp, and pass serious buyers to your team. A person checks its work where mistakes would matter.",
    },
    {
      q: "Which CRM do you set up?",
      a: "HubSpot, Zoho or Salesforce, chosen to suit your team and how you sell, so every enquiry is logged and followed up.",
    },
    {
      q: "Do we own the website?",
      a: "Yes. You own all the work and intellectual property we produce, including your website and its content.",
    },
  ],
  seoTitle: "More enquiries and viewings for real estate firms",
  seoDescription:
    "Ads planned around housing ad rules, AI chatbots that answer enquiries at any hour, and a CRM that tracks every lead. Growth for real estate businesses.",
};

export default industry;
