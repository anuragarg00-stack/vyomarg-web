import { SpotGrowth } from "@/components/illustrations/spots";
import type { Service } from "../types";

const service: Service = {
  slug: "sales-growth",
  name: "Sales Growth",
  inText: "sales growth",
  short: "Close more of the deals you're already working on.",
  icon: SpotGrowth,
  tone: "mist",
  headline: { text: "Turn more conversations", emph: "into customers" },
  intro:
    "We find where your deals slow down, fix the process behind them, and give your team the tools and training to close more of them.",
  problem: {
    title: "Plenty of interest, not enough sales",
    body: [
      "Your team is busy and enquiries keep coming, yet sales stay flat. Follow-ups slip, nobody is sure which deals are real, and everyone sells a little differently.",
      "Usually the problem isn't effort. It's the lack of a clear sales process, and of a CRM (customer relationship management system) that shows where every deal stands, so nothing depends on memory.",
    ],
  },
  included: [
    {
      title: "Sales process audit",
      body: "We follow how an enquiry becomes a customer today, step by step, and show you where deals slow down or drop out.",
    },
    {
      title: "Sales strategy and funnel design",
      body: "We set out who you sell to and how, and map the stages a buyer moves through, from first contact to a signed deal.",
    },
    {
      title: "Setting up HubSpot, Zoho or Salesforce",
      body: "We implement your CRM on HubSpot, Zoho or Salesforce, shaped around your sales stages, so every contact and deal has one home.",
    },
    {
      title: "Sales automation",
      body: "Reminders, task assignments and routine follow-up emails run on their own, so your team spends more of its time talking to buyers.",
    },
    {
      title: "Sales training",
      body: "Practical training for your team on the new process, the CRM and buyer conversations, so the changes stick after we step back.",
    },
    {
      title: "Part-time sales and marketing head",
      body: "A fractional, or part-time, head of sales and marketing who sets targets, guides your team and keeps plans on track, without a full-time senior hire.",
    },
    {
      title: "Help hiring your sales team",
      body: "We help you define sales roles, shape the job descriptions and assess candidates, so new people fit the process you've built.",
    },
  ],
  process: [
    {
      title: "Discover",
      body: "We review how you sell today: your process, any CRM data you have and recent deals won and lost. We also talk to the people who do the selling.",
    },
    {
      title: "Plan",
      body: "We agree your sales stages, the numbers worth tracking and the order of changes, starting with whatever is costing you the most deals.",
    },
    {
      title: "Build",
      body: "We set up the CRM, automate the routine steps and train your team, one stage at a time, so selling doesn't stop while things change.",
    },
    {
      title: "Optimise",
      body: "We track where deals move and where they stall, then adjust the process, the automation and the training with you.",
    },
  ],
  tools: {
    intro: "We set up and work in the CRM that suits your team. If you already use one of these, we start from what you have.",
    items: ["HubSpot", "Zoho", "Salesforce"],
  },
  deliverables: [
    "A written review of your sales process, with what to fix first",
    "A sales strategy and a map of your sales stages",
    "A CRM set up around those stages, in your own account",
    "Automated reminders, tasks and follow-up emails",
    "Training for your team on the new process and the CRM",
    "Reports that show where every deal stands",
  ],
  timeline: {
    title: "Set in your proposal",
    body: "Your proposal sets the scope and a timeline for each stage, based on where you're starting. Ongoing help, such as a part-time sales and marketing head, can run on a monthly retainer.",
  },
  packages: ["growth-audit"],
  faqs: [
    {
      q: "Do we have to change CRM?",
      a: "No. If you already use HubSpot, Zoho or Salesforce, we work in it. If you don't have a CRM yet, we help you choose one of the three, and if you use another system, ask us on the call.",
    },
    {
      q: "Who owns the CRM and our data?",
      a: "You do. The CRM is set up in your own account, and everything we build or write for you is yours to keep.",
    },
    {
      q: "What does a part-time sales and marketing head do?",
      a: "They set sales and marketing targets, guide your team and keep plans on track, working for you part-time. How much of their time you get is agreed in your proposal.",
    },
    {
      q: "Will you help us hire salespeople?",
      a: "Yes. We help you define the roles, shape the job descriptions and assess candidates against your sales process. The final choice is always yours.",
    },
    {
      q: "Where do we start?",
      a: "With a Free Growth Audit. We look at how you win customers today and suggest where to start, and you decide whether to go further.",
    },
  ],
  solutions: ["stalled-sales", "more-leads", "team-without-hiring"],
  seoTitle: "Sales process, CRM set-up and sales training",
  seoDescription:
    "Close more of the deals you're working on. We review your sales process, set up HubSpot, Zoho or Salesforce, automate follow-ups and train your team.",
};

export default service;
