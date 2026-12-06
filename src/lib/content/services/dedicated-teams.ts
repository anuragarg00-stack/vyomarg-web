import { SpotTeam } from "@/components/illustrations/spots";
import type { Service } from "../types";

const service: Service = {
  slug: "dedicated-teams",
  name: "Dedicated Teams",
  inText: "dedicated teams",
  short: "Skilled people on your team, without a full-time hire.",
  icon: SpotTeam,
  tone: "mist",
  headline: { text: "Grow your team", emph: "without a full-time hire" },
  intro:
    "Remote developers, marketers, designers and virtual assistants who work as part of your team, either dedicated to you or part-time, on a monthly basis.",
  problem: {
    title: "You need more hands, not another full-time hire",
    body: [
      "The work keeps piling up: features to build, campaigns to run, designs to finish, inboxes to clear. But a full-time hire means a long search, a fixed cost and a commitment you may not be ready for.",
      "Freelancers come and go, and managing several of them becomes a job in itself. You want people who learn your business and stay with it.",
    ],
  },
  included: [
    {
      title: "Remote developers",
      body: "Developers who build and maintain your website, apps and software, working in your tools and to your priorities.",
    },
    {
      title: "Remote marketers",
      body: "Marketers who run your campaigns, content, email and reporting day to day, as part of your marketing team.",
    },
    {
      title: "Remote designers",
      body: "Designers for your website, ads, social posts, sales materials and product screens.",
    },
    {
      title: "Virtual assistants",
      body: "Assistants who handle admin, inbox and calendar management, research and data entry, so you can focus on running the business.",
    },
    {
      title: "Dedicated or part-time",
      body: "Choose someone who works only on your business, or part-time help. Both are offered monthly.",
    },
  ],
  process: [
    {
      title: "Discover",
      body: "We learn what work needs doing, the skills it calls for, how many hours you need and how your team works today.",
    },
    {
      title: "Plan",
      body: "We agree the role, whether it's dedicated or part-time, the working hours and how you'll share tasks and feedback.",
    },
    {
      title: "Launch",
      body: "Your new team member joins your tools and meetings, learns how your business works and starts on the first tasks you've agreed.",
    },
    {
      title: "Optimise",
      body: "We check in with you regularly, keep the work on track and plan changes with you as your needs grow.",
    },
  ],
  tools: null,
  deliverables: [
    "A remote developer, marketer, designer or virtual assistant working on your business",
    "Dedicated or part-time hours, agreed with you and billed monthly",
    "Working hours that overlap with US, UK and Australian time zones",
    "Transparent reporting on the work done",
  ],
  timeline: {
    title: "Monthly, dedicated or part-time",
    body: "Dedicated Teams run monthly, with each person either dedicated to you or part-time. Start dates, hours and any minimum term are set in your proposal.",
  },
  packages: ["dedicated-team"],
  faqs: [
    {
      q: "What's the difference between dedicated and part-time?",
      a: "A dedicated team member works only on your business. Part-time means an agreed share of someone's hours each month, which suits a smaller or less regular workload.",
    },
    {
      q: "What hours will they work?",
      a: "Their working hours overlap with US, UK and Australian time zones, and we agree the exact hours with you before they start.",
    },
    {
      q: "How do we manage them day to day?",
      a: "Like any member of your team: they work in your tools, join your meetings and follow the priorities you set. We stay in touch with you to keep things on track.",
    },
    {
      q: "Who owns the work they do?",
      a: "You do. Everything they create for you, including code, designs and content, belongs to you, and a non-disclosure agreement (NDA) is available on request.",
    },
    {
      q: "Can we start with just one person?",
      a: "Yes. You can start with one developer, marketer, designer or assistant, dedicated or part-time, and talk to us about adding more as the work grows.",
    },
  ],
  solutions: ["team-without-hiring", "build-software"],
  seoTitle: "Remote developers, marketers and designers",
  seoDescription:
    "Remote developers, marketers, designers and virtual assistants, dedicated to you or part-time, on monthly terms. You own all the work they create for you.",
};

export default service;
