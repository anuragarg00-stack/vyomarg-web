import type { Metadata } from "next";

import { calendarProviders, LegalLink, LegalPage, type LegalSection } from "@/components/sections/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { listText } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Terms of service",
<<<<<<< HEAD
  description: `The terms for working with ${siteConfig.name} and using this website: proposals, ways of working, who owns the work, results and fair use.`,
=======
  description: "The terms for using Business Data: accounts, credits, records and how you can use contact details.",
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
  path: "/terms",
  noindex: true,
});

/*
 * A draft for the owner's lawyer. The details of each engagement (scope, price,
 * payment, changes, delays, notice and ending the work) belong in the written
 * proposal, so these terms only point to it.
 */

const { name, legalName } = siteConfig;
const { email } = siteConfig.contact;

/** ", and the booking calendar (run by Calendly)," when a calendar is set up. */
const calendarAside =
  calendarProviders.length > 1
    ? `, and the booking calendars (run by ${listText(calendarProviders)}),`
    : calendarProviders.length === 1
      ? `, and the booking calendar (run by ${calendarProviders[0]}),`
      : "";

const contactUs = <LegalLink href="/contact">contact us</LegalLink>;

const sections: LegalSection[] = [
  {
    heading: "About these terms",
    paragraphs: [
      legalName
<<<<<<< HEAD
        ? `These terms are between you and ${legalName}, which runs ${name}. In these terms, “we” and “us” mean ${legalName}.`
        : `We will add the registered name of the business that runs ${name} before these terms are final.`,
      "The parts about this website apply whenever you use it. The parts about our services apply when you accept a proposal from us.",
      "Nothing in these terms limits rights you have by law.",
=======
        ? `These terms are between you and ${legalName}, which runs Business Data.`
        : "We will add the registered name of the business that runs Business Data before these terms are final.",
      "By using Business Data, you agree to them.",
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
    ],
  },
  {
    heading: "Every piece of work starts with a written proposal",
    paragraphs: [
      "Before any paid work starts, we send you a written proposal. It sets out what we will do, what you will receive, the timeline, the price and how payment works.",
      "Before these terms are final, we will set out which applies if your proposal and these terms say different things.",
    ],
  },
  {
    heading: "Ways we can work together",
    list: [
<<<<<<< HEAD
      "Fixed project: a defined piece of work, such as a website or an app, with its scope, timeline and price set in your proposal.",
      "Monthly retainer: ongoing work, such as running your ads or your outreach, paid monthly.",
      "Dedicated team: people who work on your projects each month, either dedicated to you or part-time.",
=======
      "Reselling, publishing or sharing our records with other people or businesses. You can use them within your own business.",
      "Trying to get around masking, credits or limits, or using automated tools to collect records.",
      "Trying to access another person's account or information.",
      "Disrupting Business Data, or using it to break the law.",
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
    ],
    after: "The Free Growth Audit costs nothing.",
  },
  {
    heading: "Who owns the work",
    paragraphs: [
<<<<<<< HEAD
      "You own all the work we create for you, including the intellectual property in it, such as designs, written content and code.",
      "We will set out when ownership passes to you (for example, once the work is paid for), and how open-source code, licensed images and fonts, and tools we already had are treated, before these terms are final.",
      "Work that runs on another company's product, such as the platform a website is built on, is also covered by that company's own terms.",
    ],
  },
  {
    heading: "Confidentiality",
    paragraphs: [
      "We will sign a non-disclosure agreement (NDA) on request, before you share anything sensitive with us.",
    ],
  },
  {
    heading: "What we need from you",
    paragraphs: [
      "Your proposal sets out what we need from you, such as access to accounts, information and approvals.",
      "You must have the right to let us use anything you give us for the work, such as text, images, logos and contact lists.",
    ],
  },
  {
    heading: "Changes, delays and ending the work",
    paragraphs: [
      "Your proposal sets out how we agree changes to the work, what happens if it is delayed, and how either of us can end it, including any notice needed.",
    ],
  },
  {
    heading: "Results",
    paragraphs: [
      "We plan our work carefully and report on it openly, but we can't guarantee specific results, such as a number of leads, meetings, sales or search rankings. Results also depend on things outside our control, such as your market, your competitors and the rules of the platforms we use.",
    ],
  },
  {
    heading: "Using this website",
    list: [
      "The text, design and illustrations on this website belong to us or to those who licensed them to us. You may read, print and share links to our pages, but please don't copy them for your own business.",
      "The information here is general. It isn't advice for your business, and it can change.",
      "Please use our forms only for genuine enquiries. Don't send spam, false details or harmful code, and don't try to disrupt or overload the website or get around its limits.",
      `Some links${calendarAside} lead to services run by other companies. Their own terms apply, and we aren't responsible for them.`,
=======
      "We don't promise that Business Data will always be available. Features can change.",
      "We can block an account that breaks these terms. Blocking doesn't remove its credits or unlocked records, but you can't sign in to use them while it is blocked.",
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
    ],
  },
  {
    heading: "Still to be added",
    paragraphs: ["Before these terms are final, we will add:"],
    list: [
      "which country's law applies and where disputes are settled",
      "the limits of our liability",
      "whether our services are offered to businesses only",
      "how we handle personal information we process for you, such as your customers' details or prospect lists, under a data processing agreement",
      "how we will tell you about changes to these terms",
    ],
  },
  {
    heading: "Questions",
    paragraphs: [
      <>
        If you have a question about these terms, please {contactUs}
        {email ? (
          <>
            {" "}
            or email{" "}
            <a href={`mailto:${email}`} className="font-medium text-brand-700 underline underline-offset-4 hover:text-brand-600">
              {email}
            </a>
          </>
        ) : null}
        .
      </>,
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of service"
      updated="6 December 2026"
      intro="These terms cover how we work with clients and how you may use this website. Read them with your proposal, which sets out the details of any work we do for you."
      sections={sections}
    />
  );
}
