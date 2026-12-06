import { SpotClinic } from "@/components/illustrations/spots";
import type { Industry } from "../types";

const industry: Industry = {
  slug: "healthcare-clinics",
  name: "Healthcare clinics",
  inText: "healthcare clinics",
  short: "Help new patients find you, trust you and get in touch.",
  icon: SpotClinic,
  tone: "gold",
  headline: { text: "Help new patients", emph: "find and choose you" },
  intro:
    "We help clinics get found by new patients, explain their services clearly and spend less time on routine questions. Patient information is handled only as agreed in writing before work starts.",
  challenges: [
    {
      title: "Patients compare before they call",
      body: "People read websites and compare clinics before they get in touch, so an unclear site can send them to the next one.",
    },
    {
      title: "Health ads have extra rules",
      body: "Ad platforms have extra rules for health ads, so campaigns need planning around them from the start.",
    },
    {
      title: "The same questions, again and again",
      body: "Your front desk answers the same questions about hours, services and appointments, while also looking after patients in the clinic.",
    },
  ],
  help: [
    {
      title: "A website that's easy to use",
      body: "A clear clinic website on WordPress or Webflow that explains your services and makes it easy to call or ask for an appointment from any phone.",
      service: "web-app-development",
    },
    {
      title: "Get found by new patients",
      body: "SEO (search engine optimisation), including visibility in AI search, plus Google Ads and Meta Ads planned around the platforms' rules for health ads.",
      service: "digital-marketing",
    },
    {
      title: "Routine questions, answered",
      body: "An AI chatbot on your website or WhatsApp answers everyday questions and passes anything medical to your team. It's never given patient records without your approval, and a person checks its work.",
      service: "ai-automation",
    },
    {
      title: "A brand patients trust",
      body: "Brand strategy, logo and visual design that make your clinic look as professional online as it is in person.",
      service: "branding-creative",
    },
  ],
  solutions: ["website-conversion", "ad-spend", "use-ai"],
  faqs: [
    {
      q: "How do you handle patient information?",
      a: "Patient information is handled only as agreed in writing before any work starts. AI tools are never given patient records without your clinic's approval.",
    },
    {
      q: "Can you run ads for a clinic?",
      a: "Yes. Ad platforms have extra rules for health ads, and we plan your campaigns around them from the start.",
    },
    {
      q: "Will a chatbot answer medical questions?",
      a: "It's set up to answer everyday questions, such as opening hours, services and how to make an appointment, and to pass anything medical to your team. A person checks its work where mistakes would matter.",
    },
    {
      q: "How long does a new clinic website take?",
      a: "Our Website Launch package covers design, build and SEO basics over 4 to 6 weeks. The exact scope is set in your proposal.",
    },
  ],
  seoTitle: "Websites, search and ads for healthcare clinics",
  seoDescription:
    "A clear website, search, ads and AI for routine questions, so new patients can find and choose your clinic. Patient data handled only as agreed in writing.",
};

export default industry;
