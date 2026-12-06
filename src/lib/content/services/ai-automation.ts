import { SpotChip } from "@/components/illustrations/spots";
import type { Service } from "../types";

const service: Service = {
  slug: "ai-automation",
  name: "AI & Automation",
  inText: "AI and automation",
  short: "Give your team time back from repetitive work.",
  icon: SpotChip,
  tone: "blush",
  headline: { text: "Take the repetitive work", emph: "off your team's plate" },
  intro:
    "We put AI and automation to work on the tasks that fill your team's day, like answering common questions, sorting documents and moving data between tools. A person checks the work wherever a mistake would matter.",
  problem: {
    title: "Too much of the day goes on routine work",
    body: [
      "The same customer questions, every day. Details copied from one system to another. Documents read and summarised by hand. It adds up, and it keeps your people from the work that grows the business.",
      "You know AI could help, but it's hard to tell which tools are worth it, where to start, and how to use them without putting your data or your customers at risk.",
    ],
  },
  included: [
    {
      title: "AI consulting and readiness assessment",
      body: "We look at your processes, data and tools, then show you where AI would save time, where it wouldn't, and what to do first.",
    },
    {
      title: "Chatbots for websites and WhatsApp",
      body: "An AI chatbot that answers common questions and collects enquiries on your website or WhatsApp, and passes harder conversations to your team.",
    },
    {
      title: "AI customer support agents",
      body: "AI that answers routine support questions and drafts replies, handing anything unusual to a person, so your team can focus on the conversations that need them.",
    },
    {
      title: "AI sales assistants and lead qualification",
      body: "An assistant that asks new enquiries a few questions, sorts them by how well they fit and passes the promising ones to your sales team with notes.",
    },
    {
      title: "AI agents for workflows",
      body: "Agents that carry out multi-step tasks, such as reading a request, updating a record and drafting a reply, with a person approving the steps that matter.",
    },
    {
      title: "Internal knowledge assistants",
      body: "An assistant that answers your team's questions from your own documents and policies, so people find what they need without hunting for it.",
    },
    {
      title: "Document processing and summaries",
      body: "AI that reads forms, invoices, contracts or reports, pulls out the details you need and writes short summaries for a person to check.",
    },
    {
      title: "Business process automation",
      body: "Routine steps between your tools, such as copying form entries into your sales system or sending follow-ups, set up to run on their own with Zapier, Make or n8n.",
    },
    {
      title: "Data dashboards and reporting",
      body: "Dashboards and BI (business intelligence) reports that bring figures from your tools into one view, so you can see how the business is doing at a glance.",
    },
  ],
  process: [
    {
      title: "Discover",
      body: "We map the tasks that take your team the most time, and the tools and data those tasks depend on.",
    },
    {
      title: "Plan",
      body: "We choose the one or two changes worth making first, agree what the AI may and may not do, and decide where a person checks its work.",
    },
    {
      title: "Build",
      body: "We build the chatbot, agent or automation, test it on real examples from your business, and train your team to use it.",
    },
    {
      title: "Optimise",
      body: "We review how it's working, fix the cases it gets wrong and add the next automation once the first is running well.",
    },
  ],
  tools: {
    intro: "Chatbots can run on your website or on WhatsApp, and we build automations with Zapier, Make or n8n, whichever fits the tools you already use.",
    items: ["WhatsApp", "Zapier", "Make", "n8n"],
  },
  deliverables: [
    "A readiness report: where AI would help, and what to do first",
    "A working chatbot, agent or automation, tested on real examples",
    "Clear rules for what it handles and when it hands over to a person",
    "Training for your team on using it and checking its work",
    "Written notes on how each automation works and how to change it",
    "Everything set up in your own accounts",
  ],
  timeline: {
    title: "Set in your proposal",
    body: "Your proposal sets the timeline, based on how many tasks you want to change. Our AI Starter package covers an audit, one chatbot or automation, and team training.",
  },
  packages: ["ai-starter"],
  faqs: [
    {
      q: "Will AI replace my staff?",
      a: "That isn't the aim. We use AI for the repetitive parts of the job, such as common questions and first drafts, so your people have more time for the work that needs them.",
    },
    {
      q: "What happens to our data?",
      a: "You decide which data the tools may use, and we agree it with you before any work starts. A non-disclosure agreement (NDA) is available on request.",
    },
    {
      q: "What if the chatbot gets something wrong?",
      a: "We set it up to answer from information you've approved and to pass a conversation to your team when a question falls outside it. We test it on real questions before it goes live, and a person checks its work wherever a mistake would matter.",
    },
    {
      q: "Who looks after it once it's live?",
      a: "Your team, if you'd like: we train them to use it and show them how to make simple changes. Or we can keep looking after it for you.",
    },
    {
      q: "Where should we start?",
      a: "With one task that's frequent, repetitive and easy to check, such as answering common customer questions. Our AI Starter package covers an audit, one chatbot or automation, and team training.",
    },
  ],
  solutions: ["use-ai", "website-conversion", "stalled-sales"],
  seoTitle: "AI chatbots, agents and business automation",
  seoDescription:
    "AI chatbots for your website and WhatsApp, support and sales assistants, and automations built with Zapier, Make or n8n, with a person checking key work.",
};

export default service;
