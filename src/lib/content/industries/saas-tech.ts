import { SpotRocket } from "@/components/illustrations/spots";
import type { Industry } from "../types";

const industry: Industry = {
  slug: "saas-tech",
  name: "SaaS and tech startups",
  inText: "software companies and tech startups",
  short: "Get your product built and in front of the right buyers.",
  icon: SpotRocket,
  tone: "mist",
  headline: { text: "From first version to", emph: "first paying customers" },
  intro:
    "We help software-as-a-service (SaaS) and tech startups build their product, reach the right buyers and grow, with one team for marketing, technology and AI.",
  challenges: [
    {
      title: "Building takes longer than planned",
      body: "Features pile up before launch, so the first version arrives later than planned while your cash runs down.",
    },
    {
      title: "A good product won't sell itself",
      body: "Even a strong product needs a steady flow of the right buyers, and founders rarely have time to build that while also building the product.",
    },
    {
      title: "Hiring before demand is proven",
      body: "Building a full in-house team before you know what customers want is slow, and it ties up money you may need elsewhere.",
    },
  ],
  help: [
    {
      title: "A first version you can sell",
      body: "We build web applications, SaaS products and mobile apps. Our MVP (minimum viable product) package gives startups a first version with just the features needed to launch.",
      service: "web-app-development",
    },
    {
      title: "Meetings with the right buyers",
      body: "We research prospect lists, run LinkedIn and cold email outreach in line with GDPR and CAN-\u2060SPAM, and book calls with people who fit. Every email has a clear way to opt out.",
      service: "lead-generation",
    },
    {
      title: "Visitors who become sign-ups",
      body: "We work on SEO (search engine optimisation), content and your sign-up pages, so people who find you understand the product and know what to do next.",
      service: "digital-marketing",
    },
    {
      title: "A team without hiring full-time",
      body: "Remote developers, marketers or designers on a monthly basis, dedicated to your work or part-time, so you can grow the team before you commit to hiring.",
      service: "dedicated-teams",
    },
  ],
  solutions: ["build-software", "more-leads", "team-without-hiring"],
  faqs: [
    {
      q: "Who owns the code and the product?",
      a: "You do. You own all the work and intellectual property we produce, and an NDA (non-disclosure agreement) is available on request if you'd like one before sharing your idea.",
    },
    {
      q: "How long does a first version take?",
      a: "Our MVP package is planned for 8 to 12 weeks. The exact scope and timeline are set in your proposal.",
    },
    {
      q: "Can you help with marketing as well as building?",
      a: "Yes. One team covers marketing, technology and AI, so the people building your product and the people bringing in buyers work from the same plan.",
    },
    {
      q: "Will your working hours overlap with ours?",
      a: "Our working hours overlap with US, UK and Australian time zones, so there's time in your working day to talk to the team live.",
    },
  ],
  seoTitle: "Build and grow your SaaS or tech startup",
  seoDescription:
    "Build your first version, reach the right buyers and turn visitors into sign-ups. One team for marketing, software and AI, for SaaS and tech startups.",
};

export default industry;
