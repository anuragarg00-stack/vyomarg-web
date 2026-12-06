import type { Metadata } from "next";

import { LegalLink, LegalPage, type LegalSection } from "@/components/sections/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { pricing, siteConfig } from "@/lib/site";
import { formatINR } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Terms of service",
  description: "The terms for using Business Data: accounts, credits, records and how you can use contact details.",
  path: "/terms",
  noindex: true,
});

const { legalName } = siteConfig;

const sections: LegalSection[] = [
  {
    heading: "About these terms",
    paragraphs: [
      legalName
        ? `These terms are between you and ${legalName}, which runs Business Data.`
        : "We will add the registered name of the business that runs Business Data before these terms are final.",
      "By using Business Data, you agree to them.",
    ],
  },
  {
    heading: "Your account",
    list: [
      "You need a working email address to set up an account. Please give accurate details.",
      "Keep your password private. You are responsible for what happens on your account.",
      "Credits and unlocked records belong to one account and aren't shared with others.",
    ],
  },
  {
    heading: "Credits and prices",
    list: [
      `You can add credits with one-time payments in Indian rupees. At the moment, each payment can be from ${formatINR(pricing.minRechargeInr)} to ${formatINR(pricing.maxRechargeInr)}. There is no subscription.`,
      "Credits don't expire. They are whole numbers, rounded down.",
      "Prices can change. A change doesn't alter your balance, but the same credits may then unlock more or fewer records.",
      "The app shows you the cost, and asks you to confirm, before it uses your credits.",
      "Each record is charged once per account. You can open or download it again for free while your account is active and the record stays in our database.",
      <>
        Credits used to unlock a record aren&apos;t returned when a contact detail is wrong. See our{" "}
        <LegalLink href="/refunds">refunds and cancellations</LegalLink> page.
      </>,
    ],
  },
  {
    heading: "What to expect from the records",
    list: [
      "Records come from company lists. They can be wrong, incomplete or out of date, and some have no phone number or email.",
      "We don't test phone numbers or email addresses.",
      "One company can have more than one record, and each record is unlocked separately.",
      "Records aren't exclusive. Other customers can unlock them too.",
      "Recommendations follow fixed rules. So do scores, unless they came with an imported list. Neither shows whether a company wants to buy.",
      "Records can change or be removed.",
    ],
    after: (
      <>
        There is more on our <LegalLink href="/data">data page</LegalLink>.
      </>
    ),
  },
  {
    heading: "Using contact details",
    paragraphs: [
      "We don't check Do Not Disturb lists, or whether someone has agreed to be contacted. Before you call, message or email someone, you must make sure that you are allowed to. You must:",
    ],
    list: [
      "follow the laws that apply to you, including those on marketing calls and messages, and on personal data",
      "stop when someone asks you not to contact them again",
      "keep the details you download safe, and use them only for lawful business purposes",
      "not use them to harass, mislead or harm anyone",
    ],
  },
  {
    heading: "What isn't allowed",
    list: [
      "Reselling, publishing or sharing our records with other people or businesses. You can use them within your own business.",
      "Trying to get around masking, credits or limits, or using automated tools to collect records.",
      "Trying to access another person's account or information.",
      "Disrupting Business Data, or using it to break the law.",
    ],
  },
  {
    heading: "Availability and blocked accounts",
    paragraphs: [
      "We don't promise that Business Data will always be available. Features can change.",
      "We can block an account that breaks these terms. Blocking doesn't remove its credits or unlocked records, but you can't sign in to use them while it is blocked.",
    ],
  },
  {
    heading: "Still to be added",
    paragraphs: [
      "Before these terms are final, we will add sections on liability, which law applies, how disputes are settled, how accounts are closed, and how we will tell you about changes.",
    ],
  },
  {
    heading: "Questions",
    paragraphs: [
      <>
        If you have a question about these terms, please <LegalLink href="/contact">contact us</LegalLink>.
      </>,
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of service"
      updated="30 November 2026"
      intro="These terms cover your account, how credits work, what you can expect from our records, and how you can use contact details."
      sections={sections}
    />
  );
}
