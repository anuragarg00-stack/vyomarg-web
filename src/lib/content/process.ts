import {
  SpotChart,
  SpotCompass,
  SpotGrowth,
  SpotHandshake,
  SpotPrivacy,
  SpotRocket,
  SpotTeam,
  SpotTelescope,
  SpotWorkflow,
  SpotCalendar,
  SpotChecklist,
  SpotRecruit,
  type SpotIcon,
} from "@/components/illustrations/spots";

import type { Point, Tone } from "./types";

/*
 * How every engagement runs, the ways to work with us, and why clients choose
 * us. Each point comes from the owner's plan; nothing here is a claim about
 * past results.
 */

export type Step = Point & { step: string; icon: SpotIcon };

/** Discover → Plan → Build or Launch → Optimise. */
export const processSteps: Step[] = [
  {
    step: "Discover",
    title: "Understand where you are",
    body: "We learn how you win customers today: your offer, your buyers, your numbers and the tools you use.",
    icon: SpotTelescope,
  },
  {
    step: "Plan",
    title: "Agree what to do first",
    body: "You get a written plan with the work, the measures that matter and the cost, before anything starts.",
    icon: SpotCompass,
  },
  {
    step: "Build or Launch",
    title: "Put the plan to work",
    body: "We build what the plan needs, from campaigns to a website, an app or an automation, and launch it with you.",
    icon: SpotRocket,
  },
  {
    step: "Optimise",
    title: "Measure and improve",
    body: "We measure what's working, report it in plain English and keep making it better, month by month on ongoing work.",
    icon: SpotGrowth,
  },
];

export type Model = Point & { icon: SpotIcon; tone: Tone; bestFor: string; billing: string };

/** The three ways to work with us. */
export const engagementModels: Model[] = [
  {
    title: "Fixed project",
    body: "A set scope, timeline and price, agreed in writing before work starts.",
    bestFor: "Websites, apps, first product versions and one-off builds.",
    billing: "Priced per project",
    icon: SpotChecklist,
    tone: "mist",
  },
  {
    title: "Monthly retainer",
    body: "Ongoing work for a monthly fee, with a report every month.",
    bestFor: "Lead generation, marketing, search and continuous improvement.",
    billing: "Billed monthly",
    icon: SpotCalendar,
    tone: "gold",
  },
  {
    title: "Dedicated team",
    body: "Developers, marketers, designers or virtual assistants who work as part of your team, either dedicated to you or part-time.",
    bestFor: "Steady work you'd otherwise hire for.",
    billing: "Billed monthly",
    icon: SpotRecruit,
    tone: "blush",
  },
];

export type Reason = Point & { icon: SpotIcon; tone: Tone };

/** Why Vyomarg: the four points in the plan. */
export const reasons: Reason[] = [
  {
    title: "One team for growth and technology",
    body: "Marketing, sales, websites, apps and AI under one roof, so nothing gets lost between agencies.",
    icon: SpotTeam,
    tone: "mist",
  },
  {
    title: "Hours that overlap with yours",
    body: "Our working hours overlap with the US, UK and Australia, so calls and answers fit your working day.",
    icon: SpotCalendar,
    tone: "gold",
  },
  {
    title: "Reporting you can read",
    body: "Regular reports in plain English on the numbers you care about, such as leads, meetings, sales and spend.",
    icon: SpotChart,
    tone: "blush",
  },
  {
    title: "You own everything we make",
    body: "Code, designs and content are yours. A non-disclosure agreement (NDA) is available on request, before you share anything.",
    icon: SpotPrivacy,
    tone: "mist",
  },
];

/** What we report on. Each proposal names the measures for that piece of work. */
export const measures: (Point & { icon: SpotIcon })[] = [
  { title: "Leads and meetings", body: "How many qualified leads came in, and how many became booked calls.", icon: SpotHandshake },
  { title: "Cost per lead", body: "What each lead cost across ads and outreach, so spend goes where it works.", icon: SpotChart },
  { title: "Website conversion", body: "How many visitors become enquiries, sign-ups or sales.", icon: SpotGrowth },
  { title: "Time saved", body: "Which tasks automation now handles, and the hours your team gets back.", icon: SpotWorkflow },
];
