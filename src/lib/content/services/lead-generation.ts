import { SpotTarget } from "@/components/illustrations/spots";
import type { Service } from "../types";

const service: Service = {
  slug: "lead-generation",
  name: "Lead Generation",
  inText: "lead generation",
  short: "More sales meetings with the right buyers.",
  icon: SpotTarget,
  tone: "mist",
  headline: { text: "Get more meetings with", emph: "the right buyers" },
  intro:
    "We find the businesses that fit your offer, start conversations with the people who decide, and book qualified meetings into your calendar. Every month you see the leads, meetings booked and cost per lead.",
  problem: {
    title: "A good offer, but not enough conversations",
    body: [
      "You know what you sell is good, but too few of the right people hear about it. Referrals come and go, and too much time goes on contacts who were never going to buy.",
      "Doing outreach yourself is slow: finding the right companies, writing to them, following up and sorting the curious from the serious. Without a system, it's the first thing to slip when you get busy.",
    ],
  },
  included: [
    {
      title: "Business-to-business leads",
      body: "We find companies that match your best customers and reach the people who make buying decisions there, so you spend your time on businesses that can actually buy.",
    },
    {
      title: "Cold email outreach",
      body: "We write short, researched emails to the right people, run in line with GDPR (Europe's data protection law) and CAN-⁠SPAM (the US law on commercial email). Every email has a clear opt-out.",
    },
    {
      title: "LinkedIn outreach",
      body: "We contact decision-makers on LinkedIn with relevant, personal messages, and turn the conversations that show real interest into leads for you. Anyone who says no isn't contacted again.",
    },
    {
      title: "Meetings booked for you",
      body: "When a prospect is interested, we handle the back-and-forth and book the meeting into your calendar, with notes on who they are and what they need.",
    },
    {
      title: "Lead qualification",
      body: "We check every lead against the criteria you set, such as company size, role and need, so the meetings you take are with people who can buy.",
    },
    {
      title: "Prospect lists and research",
      body: "We build lists of the companies and people who match your ideal customer, with the research that makes each message relevant to them.",
    },
    {
      title: "Landing pages and funnels",
      body: "We build focused pages that turn interest into enquiries, and the step-by-step path, or funnel, that takes a prospect from first click to a booked call.",
    },
    {
      title: "Lead tracking and follow-up",
      body: "We set up a CRM, the system that keeps track of every lead and deal, and write follow-up emails that stay in touch with leads who aren't ready yet.",
    },
  ],
  process: [
    {
      title: "Discover",
      body: "We learn what you sell, who buys it and why, and what you've tried so far. Together we agree who your ideal buyers are.",
    },
    {
      title: "Plan",
      body: "We choose the channels (email, LinkedIn or both), build the prospect lists, write the messages and agree how we'll qualify each lead.",
    },
    {
      title: "Launch",
      body: "Outreach goes live, with a clear way to opt out in every email. We handle replies, qualify the leads and book meetings into your calendar.",
    },
    {
      title: "Optimise",
      body: "Each month we review what's working, from the lists to the messages, and adjust. You get a report on leads, meetings booked and cost per lead.",
    },
  ],
  tools: null,
  deliverables: [
    "A clear profile of your ideal buyers",
    "Researched prospect lists, which you keep",
    "Email and LinkedIn messages written for your buyers",
    "Qualified meetings booked into your calendar",
    "Landing pages and funnels, where your campaigns need them",
    "A CRM set up to track every lead, with follow-up emails in place",
    "A monthly report on leads, meetings booked and cost per lead",
  ],
  timeline: {
    title: "How each month works",
    body: "Lead generation runs month by month. Once we've researched your market, built the lists and agreed the messages with you, each month we run the outreach, book meetings and send you a report.",
  },
  packages: ["lead-engine"],
  faqs: [
    {
      q: "How many leads or meetings will I get?",
      a: "We don't promise numbers up front, because results depend on your market and your offer. In the Discover step we set realistic goals together, and every month we report on leads, meetings booked and cost per lead.",
    },
    {
      q: "Which rules does your cold email follow?",
      a: "We run cold email in line with GDPR and CAN-⁠SPAM. Every email has a clear way to opt out, and anyone who opts out isn't contacted again.",
    },
    {
      q: "Will the messages sound like us?",
      a: "Yes. We write in your voice, and you approve the messages before anything is sent.",
    },
    {
      q: "Do I need a CRM already?",
      a: "No. If you don't have one, we can set one up for you. If you already use one, we look at it in the Discover step and agree how to work with it.",
    },
    {
      q: "Who owns the prospect lists and messages?",
      a: "You do. You own all the work we do for you, including the lists, messages and pages we create.",
    },
  ],
  solutions: ["more-leads", "stalled-sales", "website-conversion"],
  seoTitle: "Lead generation: meetings with the right buyers",
  seoDescription:
    "We find the businesses that fit your offer, reach the people who decide and book qualified meetings into your calendar, with a clear report every month.",
};

export default service;
