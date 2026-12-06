import { SpotBrowser } from "@/components/illustrations/spots";

import type { Solution } from "../types";

const solution: Solution = {
  slug: "website-conversion",
  quote: "My website doesn't convert",
  name: "Website not converting",
  short: "Turn more of your visitors into enquiries and sales.",
  icon: SpotBrowser,
  tone: "blush",
  headline: { text: "Turn more visitors into", emph: "enquiries and sales" },
  intro:
    "People visit, look around and leave without getting in touch. We find out why, fix the message and the pages, and keep improving them after launch.",
  problem: {
    title: "Visitors arrive, then leave",
    body: [
      "People do find your site, through ads, search or social media. But the enquiry form stays quiet, or the shop gets more browsers than buyers.",
      "Perhaps it was built years ago, or put together quickly from a template. Either way, you can't tell which page is losing people or what to change first.",
    ],
  },
  causes: [
    {
      title: "It talks about you, not them",
      body: "Visitors can't tell at a glance what you offer, who it's for and why it matters to them, so they move on.",
    },
    {
      title: "No clear next step",
      body: "There's no obvious way to book, buy or ask a question, or the form asks for more than people want to give.",
    },
    {
      title: "Slow or awkward on a phone",
      body: "Pages load slowly or are hard to use on a small screen, so visitors leave before they've read anything.",
    },
    {
      title: "Nobody can see what's happening",
      body: "Without proper tracking, you can't see where visitors drop off, so every change is a guess.",
    },
  ],
  approach: [
    {
      service: "digital-marketing",
      title: "Find where visitors drop off",
      body: "We set up tracking and review your pages to see where people leave and what stops them from getting in touch.",
    },
    {
      service: "branding-creative",
      title: "Make your message clear",
      body: "We sharpen what you say and how you look, so visitors quickly see what you offer, who it's for and why they should trust you.",
    },
    {
      service: "web-app-development",
      title: "Build pages that work",
      body: "We design and build a site that loads quickly and works well on phones, on WordPress, Webflow, Shopify or WooCommerce, with the search basics in place.",
    },
    {
      service: "digital-marketing",
      title: "Keep improving after launch",
      body: "We test changes to headlines, pages and forms, and report on which ones bring more enquiries and sales.",
    },
  ],
  package: "website-launch",
  faqs: [
    {
      q: "Do I need a whole new website?",
      a: "Not always. Sometimes clearer wording, a simpler form or faster pages are enough. We look at your current site first, then recommend a fix or a rebuild.",
    },
    {
      q: "How long does a new website take?",
      a: "Our Website Launch package takes 4–\u20606 weeks and covers design, build and SEO basics, which help search engines find and understand your pages. Bigger projects are timed in your proposal.",
    },
    {
      q: "Which platforms do you build on?",
      a: "Business websites on WordPress or Webflow, and online shops on Shopify or WooCommerce. We recommend one based on what the site needs to do and who will update it.",
    },
    {
      q: "Who owns the finished site?",
      a: "You do. You own all the work and intellectual property, including the design, content and code. If you'd like us to look after it afterwards, we also offer website maintenance and support.",
    },
  ],
  seoTitle: "Website not converting? Get more enquiries",
  seoDescription:
    "Find out why visitors leave without getting in touch. We fix the message, build pages that work well on phones and keep improving them after launch.",
};

export default solution;
