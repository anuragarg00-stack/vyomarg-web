import { SpotTeam } from "@/components/illustrations/spots";
import type { Solution } from "../types";

const solution: Solution = {
  slug: "team-without-hiring",
  quote: "I need a team without hiring full-time",
  name: "A team without hiring",
  short: "Skilled people each month, dedicated or part-time.",
  icon: SpotTeam,
  tone: "mist",
  headline: { text: "The people you need,", emph: "month by month" },
  intro:
    "Get developers, marketers, designers or virtual assistants who work on your business month by month, dedicated to you or part-time, without the long search and commitment of a full-time hire.",
  problem: {
    title: "More work than your team can handle",
    body: [
      "Campaigns are waiting for a designer, the product is waiting for a developer, and nobody has time for the inbox. You need more people, but a full-time hire means a long search, a fixed salary and a commitment you may not be ready to make.",
      "Freelancers fill some of the gaps, but you end up managing several people and explaining your business again each time someone new starts.",
    ],
  },
  causes: [
    {
      title: "Hiring takes time",
      body: "Writing the job advert, interviewing and onboarding all come before a new person does any real work.",
    },
    {
      title: "The workload isn't steady",
      body: "You might need a designer for a launch and a developer the month after. Full-time roles don't fit work that changes.",
    },
    {
      title: "Freelancers come and go",
      body: "Each new freelancer has to learn your business from scratch, and what they learned leaves with them.",
    },
    {
      title: "Senior roles are a big step",
      body: "You may need someone to lead sales and marketing, but not yet enough to make a full-time senior hire.",
    },
  ],
  approach: [
    {
      title: "Tell us the skills you need",
      body: "Developers, marketers, designers or virtual assistants: we agree the roles, hours and work with you, and set them out in your proposal.",
      service: "dedicated-teams",
    },
    {
      title: "Get people who work for you",
      body: "Each person works on your business every month, dedicated to you or part-time. Our working hours overlap with US, UK and Australian time zones.",
      service: "dedicated-teams",
    },
    {
      title: "Add a part-time sales lead",
      body: "If you need senior direction, a fractional (part-time) head of sales and marketing can set the plan and guide the work.",
      service: "sales-growth",
    },
    {
      title: "Hire in-house when you're ready",
      body: "When you're ready to build your own sales team, we can help you hire it.",
      service: "sales-growth",
    },
  ],
  package: "dedicated-team",
  faqs: [
    {
      q: "Which roles can you provide?",
      a: "Developers, marketers, designers and virtual assistants. Each person can be dedicated to you or work part-time on your business.",
    },
    {
      q: "How is it billed?",
      a: "Monthly, for the roles and hours agreed in your proposal. It's one of three ways to work with us, alongside fixed projects and monthly retainers.",
    },
    {
      q: "Can I reach them during my working day?",
      a: "For part of it, yes. Their working hours overlap with US, UK and Australian time zones, and we agree the shared hours with you in your proposal.",
    },
    {
      q: "Who owns the work they produce?",
      a: "You do. You own all the work and intellectual property (IP) your team creates, and we can sign an NDA (non-disclosure agreement) on request.",
    },
  ],
  seoTitle: "Get the people you need without hiring full-time",
  seoDescription:
    "Developers, marketers, designers and virtual assistants who work on your business each month, dedicated to you or part-time, with no full-time hire.",
};

export default solution;
