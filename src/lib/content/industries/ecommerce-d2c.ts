import { SpotStore } from "@/components/illustrations/spots";
import type { Industry } from "../types";

const industry: Industry = {
  slug: "ecommerce-d2c",
  name: "E-commerce and D2C brands",
  inText: "online shops and direct-to-consumer brands",
  short: "A store that's easy to buy from, and ads you can measure.",
  icon: SpotStore,
  tone: "gold",
  headline: { text: "Turn more visitors into", emph: "paying customers" },
  intro:
    "We help e-commerce and direct-to-consumer (D2C) brands build stores that are easy to buy from, run ads you can measure and bring customers back.",
  challenges: [
    {
      title: "Ads that are hard to judge",
      body: "Money goes out every day across several ad platforms, and it's hard to tell which ads bring sales and which only bring clicks.",
    },
    {
      title: "Shoppers who leave before paying",
      body: "People browse, pick a product and leave before they pay, often because of a confusing checkout, missing details or costs they didn't expect.",
    },
    {
      title: "Standing out from bigger sellers",
      body: "Large retailers and marketplaces sell similar products, so a smaller brand needs a clear reason for people to choose it.",
    },
  ],
  help: [
    {
      title: "A store built to sell",
      body: "We build e-commerce stores on Shopify and WooCommerce, with clear product pages and a simple path to checkout, and look after them once you're live.",
      service: "web-app-development",
    },
    {
      title: "Ads and email you can measure",
      body: "We run Google Ads and Meta Ads (Facebook and Instagram) and emails that bring shoppers back, then report on your spend, the orders it brought in and the cost of each order.",
      service: "digital-marketing",
    },
    {
      title: "A brand people choose",
      body: "Brand strategy, identity and visual design that give people a clear reason to pick you over a bigger name.",
      service: "branding-creative",
    },
    {
      title: "Answers at any hour",
      body: "An AI chatbot on your website or WhatsApp answers common questions about products, delivery and returns, and passes anything else to your team. A person checks its work where mistakes would matter.",
      service: "ai-automation",
    },
  ],
  solutions: ["ad-spend", "website-conversion", "use-ai"],
  faqs: [
    {
      q: "Do you work with Shopify and WooCommerce?",
      a: "Yes. We build e-commerce stores on both, and offer maintenance and support once you're live.",
    },
    {
      q: "Which ad platforms do you run?",
      a: "Google Ads and Meta Ads, which covers Facebook and Instagram. We agree the mix with you when we plan, based on where your customers are.",
    },
    {
      q: "How will we know if the ads are working?",
      a: "Your report shows what you spent, the orders it brought in and what each order cost, so you can see which campaigns earn their place.",
    },
    {
      q: "Can a chatbot answer our customers' questions?",
      a: "Yes. It answers common questions about products, delivery and returns, on your website or WhatsApp, and passes anything else to your team. A person checks its work where mistakes would matter.",
    },
  ],
  seoTitle: "Online store growth for e-commerce and D2C brands",
  seoDescription:
    "Stores on Shopify and WooCommerce, Google and Meta ads you can measure, and email that brings customers back. Growth for e-commerce and D2C brands.",
};

export default industry;
