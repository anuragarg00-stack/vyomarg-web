import { SpotBrowser } from "@/components/illustrations/spots";
import type { Service } from "../types";

const service: Service = {
  slug: "web-app-development",
  name: "Website & App Development",
  inText: "website and app development",
  short: "Websites that bring in enquiries, and software that ships.",
  icon: SpotBrowser,
  tone: "gold",
  headline: { text: "Websites and apps built to", emph: "win customers" },
  intro:
    "From a business website or online shop to a mobile app or custom software, we design it, build it and look after it. You own everything we make.",
  problem: {
    title: "Your website or software is holding you back",
    body: [
      "Your website looks dated, is hard to update or brings in few enquiries. Or you have an idea for an app or tool, but no team to build it and no clear place to start.",
      "Patching an old site or juggling freelancers takes time and often leaves the real problem in place. You need one team that plans, designs, builds and supports the whole thing.",
    ],
  },
  included: [
    {
      title: "Business websites",
      body: "A clear website that explains what you do, earns visitors' trust and makes it easy for them to get in touch.",
    },
    {
      title: "WordPress and Webflow websites",
      body: "Websites built on WordPress or Webflow, set up so your team can edit pages and publish posts without a developer.",
    },
    {
      title: "Online shops on Shopify or WooCommerce",
      body: "E-commerce shops built on Shopify or WooCommerce, set up so customers can find what they want and check out without fuss.",
    },
    {
      title: "Landing pages",
      body: "Focused pages for a single offer or campaign, built to turn clicks from ads and emails into enquiries.",
    },
    {
      title: "Web applications and online software",
      body: "Web applications and SaaS (software as a service) products, such as customer portals and subscription tools, planned to grow as you do.",
    },
    {
      title: "Mobile apps",
      body: "Apps for iOS and Android, built separately for each or as one cross-platform app that runs on both.",
    },
    {
      title: "First versions for startups",
      body: "We build your MVP (minimum viable product): the smallest version of your product that real users can try, so you learn what works before building more.",
    },
    {
      title: "Custom business software",
      body: "Software made around how your business runs, including custom CRM (customer relationship management) and ERP (enterprise resource planning) systems.",
    },
    {
      title: "Maintenance and support",
      body: "Updates, fixes and small changes after launch, so your website or app keeps working as your business changes.",
    },
  ],
  process: [
    {
      title: "Discover",
      body: "We learn about your business, your customers and what the site or app must do, and review anything you already have.",
    },
    {
      title: "Plan",
      body: "We agree the pages or features, the platform and the timeline, and show you designs to approve before the build starts.",
    },
    {
      title: "Build",
      body: "We build in stages and share progress as we go, so you can try it and give feedback well before launch.",
    },
    {
      title: "Optimise",
      body: "After launch we fix issues, improve the parts people use most and, if you choose, look after the site or app month by month.",
    },
  ],
  tools: {
    intro: "We recommend the platform that fits what you need and who will run it day to day.",
    items: ["WordPress", "Webflow", "Shopify", "WooCommerce", "iOS", "Android"],
  },
  deliverables: [
    "A website, online shop or app, built to the scope we agree",
    "Designs for you to approve before the build starts",
    "SEO (search engine optimisation) basics, part of every Website Launch",
    "Admin access and a walkthrough, so your team can run it day to day",
    "The source code, designs and content, handed over to you",
    "Maintenance and support after launch, if you want it",
  ],
  timeline: {
    title: "Website Launch in 4–⁠6 weeks",
    body: "Our Website Launch package (design, build and SEO basics) takes 4–⁠6 weeks, and an MVP for a startup takes 8–⁠12 weeks. For anything else, the timeline is set in your proposal.",
  },
  packages: ["website-launch", "mvp"],
  faqs: [
    {
      q: "Which platform should we build on?",
      a: "It depends on what the site needs to do and who will update it. We'll recommend WordPress, Webflow, Shopify, WooCommerce or a custom build, and explain why.",
    },
    {
      q: "Do we own the website and the code?",
      a: "Yes. You own all the work and intellectual property we create for you, including the code, designs and content. A non-disclosure agreement (NDA) is available on request.",
    },
    {
      q: "Can you redesign our existing website?",
      a: "Yes. We review what you have, keep what works and plan the new site around what you need it to do now.",
    },
    {
      q: "Can you build one app for both iOS and Android?",
      a: "Yes. We can build one cross-platform app that runs on both, or a separate app for each, and we'll explain the trade-offs before you decide.",
    },
    {
      q: "What happens after launch?",
      a: "We can stay on for maintenance and support, handling updates, fixes and small changes. If you'd rather run it yourselves, we hand everything over.",
    },
  ],
  solutions: ["website-conversion", "build-software"],
  seoTitle: "Website, online shop and app development",
  seoDescription:
    "Business websites, Shopify and WooCommerce shops, mobile apps and custom software, designed and built for you. Our Website Launch package takes 4–6 weeks.",
};

export default service;
