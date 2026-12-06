import { pricing } from "@/lib/site";
import { credits, formatINR } from "@/lib/utils";

import type { Faq } from "./types";

/** The backend prices viewing and downloading separately; today they are the same. */
const recordPrice =
  pricing.creditsPerView === pricing.creditsPerDownload
    ? `revealing or downloading a new record costs ${credits(pricing.creditsPerView)}`
    : `revealing a new record costs ${credits(pricing.creditsPerView)} and downloading one costs ${credits(pricing.creditsPerDownload)}; whichever you do first sets the price for that record`;

export type FaqGroup = { id: string; title: string; items: Faq[] };

export const faqGroups: FaqGroup[] = [
  {
    id: "getting-started",
    title: "Getting started",
    items: [
      {
        q: "What is Business Data?",
        a: "A web app for finding companies to sell to. You search and filter company records, use four scores to choose who to call, and spend credits to reveal the contact details on the records you want.",
      },
      {
        q: "What if I don't sell ERP, loyalty programmes or websites?",
        a: "You can still use search, filters and exports. The opportunity scores cover only those three, so for anything else, start with the industry, place and type of company.",
      },
      {
        q: "Is it free to try?",
        a: "Creating an account is free, and so is searching, filtering, sorting and opening records. You need credits only to reveal contact details, or to download records you haven't unlocked yet. New accounts start with no credits unless we are running a welcome offer.",
      },
      {
        q: "How do I know you have companies in my area?",
        a: "Create a free account and search for your city or industry. You can look through the results before you pay for anything. The demo on this site uses invented companies, so it doesn't show what we cover.",
      },
      {
        q: "What do I need to sign up?",
        a: "Your name and email address. A phone number and company name are optional, and you don't need a card. We email you a link to create your password. It works once, and is normally valid for 48 hours.",
      },
      {
        q: "Does it work on a phone?",
        a: "It runs in a web browser, so you can open it on a phone. There, the filters open in a side panel and a record fills the screen. The company table is wide and scrolls sideways, so a larger screen is better for going through long lists.",
      },
      {
        q: "Which languages is it in?",
        a: "English only.",
      },
    ],
  },
  {
    id: "records-and-scores",
    title: "Records and scores",
    items: [
      {
        q: "What can I see before I pay?",
        a: "A company's name and type, its industry, city and state where we have them, all four scores and the recommendation. You can also see how many phone numbers are on file. Contact details are partly masked, but you can still spot a placeholder such as “N/A” that was saved as a phone number.",
      },
      {
        q: "Have the contacts been verified?",
        a: "No. We don't call numbers or test email addresses, and some details may be out of date. If a number doesn't work, you can flag it and tell our data team.",
      },
      {
        q: "Do you use AI to score companies?",
        a: "No. The scores we work out come from fixed point rules, and the recommendation follows a fixed order that you can see on the lead scores page. If a list comes with its own scores and we keep them, we don't know how its supplier worked them out.",
      },
      {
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
      },
    ],
  },
  {
    id: "credits-and-payments",
    title: "Credits and payments",
    items: [
      {
        q: "How much does it cost?",
        a: `At the current price, ${recordPrice}. ₹1 buys ${credits(pricing.creditsPerInr)}. Prices can change. The app always shows the cost of locked records before you pay for them.`,
      },
      {
        q: "Do I pay again to open the same record?",
        a: "No. Each record is charged once per account. After that you can open or download it for free, for as long as it stays in our database.",
      },
      {
        q: "What if I don't have enough credits for a download?",
        a: "You are told how many records your credits cover, including any you have already unlocked, and you can download just those. If they don't cover any, nothing is charged.",
      },
      {
        q: "How do I add credits?",
        a: `Choose any amount from ${formatINR(pricing.minRechargeInr)} to ${formatINR(pricing.maxRechargeInr)} and pay through Razorpay. These are one-time payments in Indian rupees, and there is no subscription. Every amount gets the same rate.`,
      },
      {
        q: "Do credits expire?",
        a: "No. If the price per record changes, though, the credits you already have may unlock more or fewer records than before.",
      },
      {
        q: "Do I get a credit back if a number is wrong?",
        a: "No. Reporting a problem helps our data team, but it doesn't return any credits.",
      },
    ],
  },
  {
    id: "working-with-leads",
    title: "Working with leads",
    items: [
      {
        q: "Can I call, message or track leads in Business Data?",
        a: "Not at the moment. Copy a number to call it from your phone, or export the records and import the file into your CRM. Business Data doesn't include calling, WhatsApp, reminders or a sales pipeline.",
      },
      {
        q: "Can I call or message everyone I find?",
        a: "Check first. We don't check Do Not Disturb lists, or whether someone has agreed to be contacted. You are responsible for following the rules on marketing calls, messages and emails, and on personal data.",
      },
      {
        q: "How many records can I export at once?",
        a: "Up to 50 from one page, as Excel or CSV. To get more, go to the next page and export again.",
      },
      {
        q: "Can my team share one set of credits?",
        a: "Not yet. Each account has its own credits and unlocked records.",
      },
      {
        q: "Can I upload my own company list?",
        a: "No. Only our team can import lists.",
      },
    ],
  },
  {
    id: "account-and-security",
    title: "Account and security",
    items: [
      {
        q: "How do I sign in?",
        a: "With your email address and the password you create. Two-step sign-in and single sign-on aren't available yet. If you forget your password, we can email you a reset link. It works once, and is normally valid for 30 minutes.",
      },
      {
        q: "Can I use it on more than one device?",
        a: "Yes, you can be signed in on several devices at once. Changing your password ends your other sessions, which normally takes up to 15 minutes.",
      },
      {
        q: "Do you store my card details?",
        a: "No. You enter them in Razorpay's checkout. Our app never handles your full card number or CVV, and it doesn't store your card details.",
      },
      {
        q: "Can other customers see my flags or feedback?",
        a: "No. Other customers can't see them, but our team can.",
      },
    ],
  },
];

const pick = (...questions: string[]): Faq[] => {
  const all = faqGroups.flatMap((g) => g.items);
  return questions.map((q) => {
    const found = all.find((f) => f.q === q);
    if (!found) throw new Error(`FAQ not found: ${q}`);
    return found;
  });
};

export const homeFaqs = pick(
  "Is it free to try?",
  "What can I see before I pay?",
  "Have the contacts been verified?",
  "Do I pay again to open the same record?",
  "Do you use AI to score companies?",
  "Can I call, message or track leads in Business Data?",
);

export const pricingFaqs = pick(
  "How much does it cost?",
  "Do I pay again to open the same record?",
  "What if I don't have enough credits for a download?",
  "How do I add credits?",
  "Do credits expire?",
  "Do I get a credit back if a number is wrong?",
);

export const dataFaqs = pick(
  "Have the contacts been verified?",
  "How often is the data updated?",
  "Can the same company appear more than once?",
  "Is the “Owner” always the business owner?",
  "Am I the only one who can unlock a record?",
  "How do I know you have companies in my area?",
);

export const securityFaqs = pick(
  "How do I sign in?",
  "Can I use it on more than one device?",
  "Do you store my card details?",
  "Can other customers see my flags or feedback?",
);
