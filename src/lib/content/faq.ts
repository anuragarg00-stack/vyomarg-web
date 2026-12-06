import { siteConfig } from "@/lib/site";
import { listText } from "@/lib/utils";

import { currencyNote } from "./packages";
import type { Faq } from "./types";

export type FaqGroup = { id: string; title: string; items: Faq[] };

export const faqGroups: FaqGroup[] = [
  {
    id: "working-together",
    title: "Working together",
    items: [
      {
<<<<<<< HEAD
        q: "What does Vyomarg do?",
        a: "We help businesses get more leads, more sales and better technology, from marketing to apps to AI. That covers lead generation, digital marketing, branding and creative work, sales growth, websites and apps, and AI and automation, plus dedicated teams if you need people every month.",
=======
        q: "What is Business Data?",
        a: "A web app for finding companies to sell to. You search and filter company records, use four scores to choose who to call, and spend credits to reveal the contact details on the records you want.",
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
      },
      {
        q: "How can we work with you?",
        a: "In three ways: a fixed project, a monthly retainer or a dedicated team. We'll suggest the one that suits your goals and set it out in a written proposal.",
      },
      {
        q: "Where should we start if we're not sure what we need?",
        a: "Book the Free Growth Audit. It's made for exactly this: we look at how you win customers today and suggest where to start.",
      },
      {
        q: "Can one team handle our marketing and our technology?",
        a: "Yes. One team covers marketing, technology and AI, so your ads, website, sales tools and automations can be planned together instead of by separate suppliers.",
      },
      {
        q: "Can you provide people who work as part of our team?",
        a: "Yes. Our Dedicated Team service gives you remote developers, marketers, designers or virtual assistants, dedicated or part-time, on a monthly basis. You get the help without hiring full-time.",
      },
    ],
  },
  {
    id: "pricing-and-payment",
    title: "Pricing and payment",
    items: [
      {
<<<<<<< HEAD
        q: "How much do your services cost?",
        a: `It depends on the work, so every engagement gets a written proposal with its price before anything starts. ${currencyNote()}`,
=======
        q: "What can I see before I pay?",
        a: "A company's name and type, its industry, city and state where we have them, all four scores and the recommendation. You can also see how many phone numbers are on file. Contact details are partly masked, but you can still spot a placeholder such as “N/A” that was saved as a phone number.",
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
      },
      {
        q: "Is the Free Growth Audit really free?",
        a: "Yes, there's nothing to pay. If you'd like our help afterwards, we'll send a written proposal for you to consider.",
      },
      {
        q: "How does billing work?",
        a: "A fixed project has a set price for the agreed work. A monthly retainer or a dedicated team is billed each month. Your written proposal sets out exactly what's included.",
      },
      {
<<<<<<< HEAD
        q: "How do we pay you?",
        a:
          siteConfig.payments.length > 0
            ? `You can pay by ${listText(siteConfig.payments, "or")}. Your written proposal sets out the details.`
            : "We accept international payments. Your written proposal sets out the ways you can pay.",
=======
        q: "How often is the data updated?",
        a: "Records change when our team imports company lists. There is no live feed and no fixed schedule. “Last updated” is usually the date we last imported the record or changed its main details, not the date someone checked the company's details.",
      },
      {
        q: "Can the same company appear more than once?",
        a: "Yes. If the company name, city, contact name or email is different, it is a separate record and is unlocked separately.",
      },
      {
        q: "Is the “Owner” always the business owner?",
        a: "Not always. Owner is the app's label for the contact name in the imported list, so it can be someone else at the company.",
      },
      {
        q: "Am I the only one who can unlock a record?",
        a: "No. Records aren't exclusive, so other customers can unlock them too.",
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
      },
    ],
  },
  {
    id: "contracts-and-ownership",
    title: "Contracts, ownership and confidentiality",
    items: [
      {
        q: "Who owns the work you do for us?",
        a: "You do. You own all the work we produce for you and the intellectual property (IP) in it, from designs and content to code, and we state that clearly in writing. A non-disclosure agreement (NDA) is also available on request.",
      },
      {
        q: "Can we have an NDA before we share details?",
        a: "Yes. A non-disclosure agreement (NDA) is available on request, so ask for one before you share anything confidential.",
      },
      {
        q: "What do we agree in writing before work starts?",
        a: "Every engagement starts with a written proposal covering the work, the price and the timeline, and stating that you own the work and its IP. If you'd like an NDA, we can sign that first.",
      },
      {
        q: "How do you handle our data?",
        a: "We handle your data, and your customers' data, only as agreed in writing before work starts. We don't put your records into AI tools without your approval.",
      },
      {
<<<<<<< HEAD
        q: "How do you keep cold email within the rules?",
        a: "We run cold email outreach in line with GDPR, the data protection law in the EU and UK, and CAN-\u2060SPAM, the US law on commercial email. Every email has a clear way to opt out, and we stop emailing anyone who does.",
=======
        q: "Do credits expire?",
        a: "No. If the price per record changes, though, the credits you already have may unlock more or fewer records than before.",
      },
      {
        q: "Do I get a credit back if a number is wrong?",
        a: "No. Reporting a problem helps our data team, but it doesn't return any credits.",
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
      },
    ],
  },
  {
    id: "process-and-timelines",
    title: "Process and timelines",
    items: [
      {
<<<<<<< HEAD
        q: "What's your process?",
        a: "Four stages: Discover, Plan, Build or Launch, and Optimise. We learn how your business works, agree a plan with you, build or launch the work, then improve it based on what we see.",
=======
        q: "Can I call, message or track leads in Business Data?",
        a: "Not at the moment. Copy a number to call it from your phone, or export the records and import the file into your CRM. Business Data doesn't include calling, WhatsApp, reminders or a sales pipeline.",
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
      },
      {
        q: "How long does a project take?",
        a: "A Website Launch takes 4–\u20606 weeks, and an MVP (the first working version of an app or software product) takes 8–\u206012 weeks. For other work, the timeline is set in your proposal, and retainers and dedicated teams run month by month.",
      },
      {
        q: "What tools do you use?",
        a: "It depends on the service. For example, we run ads on Google Ads, Meta Ads and LinkedIn Ads, set up customer relationship management (CRM) systems in HubSpot, Zoho or Salesforce, build websites on WordPress or Webflow, and automate tasks with Zapier, Make or n8n.",
      },
      {
        q: "Can you improve what we already have, rather than start again?",
        a: "Yes. We can audit your sales process, improve how your current website turns visitors into enquiries, or maintain and support a site you already run.",
      },
    ],
  },
  {
    id: "time-zones-and-communication",
    title: "Time zones and communication",
    items: [
      {
        q: "Will your working hours overlap with ours?",
        a: "Our working hours overlap with US, UK and Australian time zones, so we can talk during your working day. If you're somewhere else, tell us your time zone when you book a call.",
      },
      {
        q: "How do we book a call?",
        a: "Use the Book a call button at the top of any page. Your first call can be the Free Growth Audit.",
      },
      {
        q: "What happens on the Free Growth Audit?",
        a: "We talk through how you win customers today: your marketing, your website, your sales process and the tools you use. Then we suggest where to start.",
      },
      {
        q: "How will you keep us updated?",
        a: "Reporting is transparent: on monthly work, we report every month on what we did and what it led to, such as leads, meetings booked and cost per lead. On a fixed project, we keep you updated at each stage.",
      },
    ],
  },
];

/** Questions picked by their exact text. A missing one fails loudly. */
function pick(...questions: string[]): Faq[] {
  const all = faqGroups.flatMap((g) => g.items);
  return questions.map((q) => {
    const found = all.find((f) => f.q === q);
    if (!found) throw new Error(`FAQ not found: ${q}`);
    return found;
  });
}

<<<<<<< HEAD
/** The six questions shown on the home page. */
export const homeFaqs: Faq[] = pick(
  "How can we work with you?",
  "How much do your services cost?",
  "What happens on the Free Growth Audit?",
  "Who owns the work you do for us?",
  "Will your working hours overlap with ours?",
  "How will you keep us updated?",
=======
export const homeFaqs = pick(
  "Is it free to try?",
  "What can I see before I pay?",
  "Have the contacts been verified?",
  "Do I pay again to open the same record?",
  "Do you use AI to score companies?",
  "Can I call, message or track leads in Business Data?",
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
);

/** One group's questions, by its id. */
export function faqGroup(id: string): Faq[] {
  const group = faqGroups.find((g) => g.id === id);
  if (!group) throw new Error(`No FAQ group called ${id}`);
  return group.items;
}

/** Questions picked by their exact wording, from any group. */
export function faqsByQuestion(...questions: string[]): Faq[] {
  const all = faqGroups.flatMap((g) => g.items);
  return questions.map((q) => {
    const found = all.find((f) => f.q === q);
    if (!found) throw new Error(`FAQ not found: ${q}`);
    return found;
  });
}
