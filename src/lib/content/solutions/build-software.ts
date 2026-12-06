import { SpotLaptop } from "@/components/illustrations/spots";
import type { Solution } from "../types";

const solution: Solution = {
  slug: "build-software",
  quote: "I need an app or software built",
  name: "Getting software built",
  short: "Web apps, mobile apps and software you own.",
  icon: SpotLaptop,
  tone: "gold",
  headline: { text: "Get your app or software built, and", emph: "own all of it" },
  intro:
    "We plan and build web apps, mobile apps and custom software for your business. Startups can launch a first version (an MVP, or minimum viable product) in 8–\u206012 weeks, and everything we build belongs to you.",
  problem: {
    title: "Getting it built is the hard part",
    body: [
      "You have an idea for a product, or your business runs on spreadsheets and tools that don't talk to each other. You know the right software would help, but you don't have developers, and hiring them takes time you don't have.",
      "Or you've tried before: a quote that kept growing, a freelancer who went quiet, or a half-finished app that nobody else can pick up.",
    ],
  },
  causes: [
    {
      title: "No developers in-house",
      body: "Building software takes developers, and recruiting them takes time and a long-term commitment, all before any work starts.",
    },
    {
      title: "Trying to build everything at once",
      body: "When the first version has to do everything, the launch keeps slipping. A smaller first release reaches users sooner and shows you what to build next.",
    },
    {
      title: "Ready-made tools don't fit",
      body: "Off-the-shelf apps cover the common cases, so your team works around the gaps with spreadsheets, copying and pasting, and manual steps.",
    },
    {
      title: "No clear view of progress",
      body: "When you can't see what has been built, or who owns the code, projects drift and are hard to hand over.",
    },
  ],
  approach: [
    {
      title: "Agree what to build first",
      body: "We start with who will use it and what it must do on day one. Everything else goes on a list for later, and the scope is set in your proposal.",
      service: "web-app-development",
    },
    {
      title: "Build it for web or mobile",
      body: "We build web apps, mobile apps for iOS and Android, or custom software such as a CRM (to manage customers) or an ERP system (to run operations). You get clear progress reports throughout.",
      service: "web-app-development",
    },
    {
      title: "Find your first users",
      body: "If you're selling it, our marketing team can plan the launch, using search, ads and email to bring in your first users.",
      service: "digital-marketing",
    },
    {
      title: "Keep improving it",
      body: "After launch, a dedicated or part-time developer can keep fixing, improving and adding to it, month by month.",
      service: "dedicated-teams",
    },
  ],
  package: "mvp",
  faqs: [
    {
      q: "Do I need a detailed brief before we talk?",
      a: "No. An idea and the problem it solves are enough to start. We work out the details with you in the Discover and Plan stages, before any building begins.",
    },
    {
      q: "How long will it take?",
      a: "Our MVP package builds a startup's first app or software product in 8–\u206012 weeks. For other projects, such as custom software for your own team, the timeline is set in your proposal.",
    },
    {
      q: "Who owns the code?",
      a: "You do. You own all the work and intellectual property (IP) from your project, and we can sign an NDA (non-disclosure agreement) before you share your idea.",
    },
    {
      q: "Can you build mobile apps as well as web apps?",
      a: "Yes. We build web apps and mobile apps for iOS and Android, either as separate apps or as one cross-platform app that runs on both.",
    },
  ],
  seoTitle: "Get your app or software built, and own it",
  seoDescription:
    "Web apps, mobile apps and custom software, planned with you and owned by you. Startups can launch a first version in 8–12 weeks with our MVP package.",
};

export default solution;
