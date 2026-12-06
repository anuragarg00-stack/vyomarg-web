import type { Metadata } from "next";

import { LegalLink, LegalPage, type LegalSection } from "@/components/sections/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy policy",
  description: "What information Business Data stores, who can see it, and how to ask for a change.",
  path: "/privacy",
  noindex: true,
});

const { legalName, grievanceOfficer } = siteConfig;
const contact = <LegalLink href="/contact">contact us</LegalLink>;

/*
 * Every statement here was checked against the code. When the product changes,
 * change this too. In particular, remove the first two points under "What other
 * customers can see" once notes and search trends are no longer shared, and the
 * third once the API's export routes ignore `unlocked_by` (as search already does).
 */
const sections: LegalSection[] = [
  {
    heading: "Who we are",
    paragraphs: [
      legalName
        ? `Business Data is run by ${legalName}. In this policy, "we" means ${legalName}.`
        : "We will add the registered name and address of the business that runs Business Data before this policy is final.",
    ],
  },
  {
    heading: "Your account",
    paragraphs: ["To create an account, we need your email address. Our sign-up forms also ask for:"],
    list: [
      "your name",
      "your phone number and company name, if you choose to give them",
    ],
    after: "When you set a password, we store a bcrypt hash of it and not the password itself.",
  },
  {
    heading: "How you use Business Data",
    paragraphs: ["We store these with your account:"],
    list: [
      "searches you make on the Leads screen, including what you typed, your filters and the number of results",
      "the records you unlock, your downloads, and changes to your credits",
      "the numbers you flag, the feedback you send and any notes you add to a record",
      "your sign-ins, sign-outs and downloads, and each time the app renews your session (when you open or reload it, and normally about every 15 minutes while you use it). These can include your IP address and details about your browser",
      "other account activity, which can include your IP address, and the phone number and company when you flag a number",
    ],
  },
  {
    heading: "What other customers can see",
    list: [
      "Every signed-in user can read the notes added to a record, even if they haven't unlocked it. Please don't put personal or confidential information in notes.",
      "Analytics shows every signed-in user the 10 most common searches on the Leads screen across all accounts. It doesn't show who made them, but it does show exactly what was typed. Please don't search for anything you need to keep private.",
      "Other customers may be able to find out which records your account has unlocked.",
      "Other customers can't see the numbers you flag or the feedback you send.",
    ],
  },
  {
    heading: "What our team can see",
    paragraphs: [
      "Our administrators can see accounts, credit changes, payments and activity logs. They can also see feedback and flagged numbers. Your name and email address appear with your feedback.",
    ],
  },
  {
    heading: "Payments",
    paragraphs: [
      "Payments are made through Razorpay's checkout, so our app doesn't handle your full card number or CVV, and it doesn't store card details.",
      "When you start a payment, we send Razorpay your user ID, email address, the amount and the number of credits. If your name and phone number are saved in your profile, we pass them to the checkout too.",
      "For each payment, we store the amount, credits, status, order details, payment ID and Razorpay's signature. We also store the payment method if Razorpay reports it, and the reason if a payment fails. Razorpay's own privacy policy covers the information you give it.",
    ],
  },
  {
    heading: "Emails",
    paragraphs: [
      "We send emails about your account, such as links to set or reset your password, payment confirmations and changes to your credits. They are sent through an email service, which handles your email address and the message.",
    ],
  },
  {
    heading: "Business records",
    paragraphs: [
      "Our database holds details about companies. Some can be personal, such as a contact's name, phone number, email or address. These details come from company lists that our team imports.",
      "Signed-in users can search records, including by contact name and phone number. Contact details are partly masked until a customer uses credits to unlock the record.",
      <>
        If a record is about you or your business, you can ask us to correct or remove it. You don&apos;t need an account.
        Please {contact} with the company name, and tell us which details you mean.
      </>,
    ],
  },
  {
    heading: "Cookies and browser storage",
    paragraphs: [
      "This website doesn't set cookies, and it has no analytics or advertising trackers.",
      "The Business Data app uses:",
    ],
    list: [
      "a cookie that keeps you signed in. By default it lasts for 7 days, and it is renewed while you use the app",
      "a cookie that can remember whether the side menu is open, for up to a year",
      "browser storage for your theme, whether you are signed in, whether you have seen the filters, and why you were last signed out",
    ],
    after: "The page for adding credits also loads Razorpay's checkout when you pay. Razorpay may set cookies of its own.",
  },
  {
    heading: "This website's forms",
    paragraphs: [
      "When you sign up here, your browser sends your details straight to our app's server. We don't put them in web addresses.",
      "If you use the contact form, your name, email address, company name (if you give one) and message go to the service our team uses to receive messages. To limit repeated messages, our server also keeps the sender's IP address in its memory for a short time.",
      "Our own servers, and the companies that host our website and app, may also keep technical logs. These can include IP addresses and email addresses.",
    ],
  },
  {
    heading: "How long we keep information",
    paragraphs: ["We will add how long we keep each kind of information before this policy is final."],
  },
  {
    heading: "Your choices",
    paragraphs: [
      "You can change your name, phone number, company name and password on your Profile page.",
      <>
        You can&apos;t change your email address or delete your account in the app. Please {contact} to ask for either, or
        for a copy or correction of your information.
      </>,
    ],
  },
  {
    heading: "Questions and complaints",
    paragraphs: [
      grievanceOfficer.name && grievanceOfficer.email ? (
        <>
          Our grievance officer is {grievanceOfficer.name}. You can email them at{" "}
          <a href={`mailto:${grievanceOfficer.email}`} className="font-medium text-brand-700 underline underline-offset-4">
            {grievanceOfficer.email}
          </a>
          .
        </>
      ) : (
        <>For now, please {contact}. We will add our grievance officer&apos;s details before this policy is final.</>
      ),
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="6 December 2026"
      intro="This page explains what information we store, who can see it, and how to ask us to change it."
      sections={sections}
    />
  );
}
