import type { Metadata } from "next";

import { calendarProviders, LegalLink, LegalPage, type LegalSection } from "@/components/sections/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { listText } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Privacy policy",
<<<<<<< HEAD
  description: `How ${siteConfig.name} handles your information when you visit this website or contact us: what we collect, why, who receives it and your rights.`,
=======
  description: "What information Business Data stores, who can see it, and how to ask for a change.",
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
  path: "/privacy",
  noindex: true,
});

/*
<<<<<<< HEAD
 * A draft for the owner's lawyer. Every statement was checked against the code
 * on 6 December 2026: the forms and their rate limit in
 * src/app/actions/contact.ts, the consent banner in Consent.tsx and the
 * calendar in CalendarEmbed.tsx. When the site changes, change this too, and
 * the cookie policy with it.
=======
 * Every statement here was checked against the code. When the product changes,
 * change this too. In particular, remove the first two points under "What other
 * customers can see" once notes and search trends are no longer shared, and the
 * third once the API's export routes ignore `unlocked_by` (as search already does).
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
 */

const { name, legalName, privacyContact, analyticsId } = siteConfig;
const { email, phone, whatsapp, address } = siteConfig.contact;

const providers = calendarProviders;
const provider = listText(providers);

/** "A", "A or B", "A, B or C". */

/** The ways to reach us directly that are set up, for the section about them. */
const channels = [email && "email", phone && "phone", whatsapp && "WhatsApp"].filter(Boolean) as string[];
const channelVerbs = [email && "email", phone && "call", whatsapp && "message"].filter(Boolean) as string[];
const channelHeading = listText(channels).replace(/^./, (c) => c.toUpperCase());

const contactUs = <LegalLink href="/contact">contact us</LegalLink>;
const mail = (to: string) => (
  <a href={`mailto:${to}`} className="font-medium text-brand-700 underline underline-offset-4 hover:text-brand-600">
    {to}
  </a>
);
const orEmail = email ? <> or email {mail(email)}</> : null;

const privacyLine = privacyContact ? (
  privacyContact.includes("@") ? (
    <>For anything about your privacy, please email {mail(privacyContact)}.</>
  ) : (
    <>
      {privacyContact} handles privacy requests. To reach them, please {contactUs}
      {orEmail}.
    </>
  )
) : (
  <>
    We will add the contact for privacy requests before this policy is final. Until then, please {contactUs}
    {orEmail}.
  </>
);

const calendarText =
  providers.length > 1
    ? `The booking calendars on this website are run by ${provider}, not by us. Each loads only when you choose to show it or open it, so nothing is sent to either company before then. If you book a call, the details you enter go to the company that runs that calendar, which passes the booking on to us so that we can hold the call. That company's own privacy policy covers what you give it.`
    : `The booking calendar on this website is run by ${provider}, not by us. It loads only when you choose to show it or open it, so nothing is sent to ${provider} before then. If you book a call, the details you enter go to ${provider}, which passes the booking on to us so that we can hold the call. The privacy policy of ${provider} covers what you give it.`;

const sections: LegalSection[] = [
  {
    heading: "Who we are",
    paragraphs: [
      legalName
<<<<<<< HEAD
        ? `This website is run by ${legalName}${address ? `, ${address}` : ""}. ${legalName} decides how the information you give us here is used, which makes it the “controller” of that information under data protection law. In this policy, “we” and “us” mean ${legalName}.`
        : `We will add the registered name and address of the business that runs ${name} before this policy is final. That business decides how the information you give us here is used, which makes it the “controller” of that information under data protection law.`,
      ...(legalName && !address ? ["We will add our registered address before this policy is final."] : []),
      "We will also add whether we have a representative in the UK and in the EU, and how to reach them, before this policy is final.",
    ],
  },
  {
    heading: "When you visit this website",
=======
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
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
    paragraphs: [
      "Each time you open a page, your browser sends the company that hosts this website your IP address (the number that identifies your internet connection) and details such as your browser and the page you asked for. We will add whether, and for how long, it keeps these in its logs before this policy is final.",
    ],
  },
  {
    heading: "What we collect",
    paragraphs: [
<<<<<<< HEAD
      "When you use a form on this website to send us a message, ask for a call or ask for a Free Growth Audit, the form sends us:",
=======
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
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
    ],
    list: [
      "your name and email address",
      "your company name and your website, if you give them",
      "what you would like help with, if you choose an option",
      "your message",
      "which form you used, and when you sent it",
    ],
    after: [
      "You don't have to give us any of this, but we need your name, email address and message to reply.",
      "To limit repeated messages, our server also notes the IP address your message came from and your email address. It keeps them in its memory for no more than about 20 minutes, and doesn't pass the IP address on with your message.",
    ],
  },
  ...(channels.length > 0
    ? [
        {
          heading: channelHeading,
          paragraphs: [
            `If you ${listText(channelVerbs, "or")} us, we receive your contact details and what you send, and use them in the same way as a form message.`,
            ...(whatsapp
              ? ["WhatsApp is run by WhatsApp (part of Meta), and its own privacy policy covers your use of it."]
              : []),
          ],
        },
      ]
    : []),
  ...(providers.length > 0
    ? [{ heading: providers.length > 1 ? "The booking calendars" : "The booking calendar", paragraphs: [calendarText] }]
    : []),
  ...(analyticsId
    ? [
        {
          heading: "Analytics",
          paragraphs: [
            <>
              If you allow it, we use Google Analytics to count visits and see which pages people read, so that we can
              improve the website. It collects information such as the pages you view, the device and browser you use,
              and your approximate location. It runs only if you choose “Allow analytics”. Our{" "}
              <LegalLink href="/cookies">cookie policy</LegalLink> explains more.
            </>,
          ],
        },
      ]
    : []),
  {
    heading: "Why we use it",
    paragraphs: [
<<<<<<< HEAD
      "Data protection law, such as the UK and EU General Data Protection Regulation (GDPR), says we need a legal reason, called a legal basis, for each way we use your information. Ours are:",
    ],
    list: [
      "Replying to your message, arranging the call you asked for, and using what you tell us on the call to prepare your Free Growth Audit or a proposal. Our legal basis is taking the steps you have asked for before a possible contract, and our legitimate interest in answering enquiries about our work.",
      "Running this website and keeping it secure. Our legal basis is our legitimate interest in a working, safe website.",
      "Limiting repeated messages, to protect our forms from misuse. Our legal basis is our legitimate interest in keeping this website working and safe.",
      ...(analyticsId
        ? ["Measuring visits with Google Analytics. Our legal basis is your consent, which you can withdraw at any time."]
        : []),
=======
      "When you sign up here, your browser sends your details straight to our app's server. We don't put them in web addresses.",
      "If you use the contact form, your name, email address, company name (if you give one) and message go to the service our team uses to receive messages. To limit repeated messages, our server also keeps the sender's IP address in its memory for a short time.",
      "Our own servers, and the companies that host our website and app, may also keep technical logs. These can include IP addresses and email addresses.",
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
    ],
  },
  {
    heading: "Who receives it",
    paragraphs: ["Your information goes to:"],
    list: [
      "our team, who read and answer your message",
      "the service our team uses to receive messages from this website",
      "the company that hosts this website, whose servers deliver its pages and run the forms",
      "the video-call service we use, if we hold a call with you",
      ...(providers.length > 0 ? [`${provider}, if you use ${providers.length > 1 ? "a" : "the"} booking calendar`] : []),
      ...(whatsapp ? ["WhatsApp, if you message us there"] : []),
      ...(analyticsId ? ["Google, if you allow analytics"] : []),
    ],
    after:
      "We will add the names of the messaging, hosting and video-call services before this policy is final. We may also share information when the law requires us to.",
  },
  {
    heading: "Where your information is handled",
    paragraphs: [
      "Our team works from India, so the details you send us are handled outside the UK and the European Economic Area (EEA). The services listed above may also store information in other countries.",
      "Before this policy is final, we will set out the safeguards that protect your information when it is handled outside the UK and the EEA, and how you can ask for a copy of them.",
    ],
  },
  {
    heading: "How long we keep it",
    paragraphs: [
<<<<<<< HEAD
      `We haven't yet decided how long we keep your messages${analyticsId ? " and analytics information" : ""}. We will add this before this policy is final.`,
      "The IP addresses and email addresses our server uses to limit repeated messages are kept only in its memory, for no more than about 20 minutes.",
=======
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
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
    ],
  },
  {
    heading: "Your rights",
    paragraphs: ["Depending on where you live, you have the right to:"],
    list: [
      "get a copy of the information we hold about you",
      "have it corrected if it is wrong or incomplete",
      "have it deleted",
      "limit how we use it, or object to how we use it",
      "receive it in a format a computer can read, or have it sent to another organisation",
      ...(analyticsId
        ? ["withdraw your consent to analytics at any time, using “Cookie settings” at the bottom of any page"]
        : []),
    ],
    after: [
      "This website doesn't make decisions about you by automated means.",
      "To use any of these rights, contact us as shown below. You can also complain to a data protection authority, such as the Information Commissioner's Office (ICO) in the UK, or the authority in the country where you live or work.",
    ],
  },
  {
    heading: "How to contact us",
    paragraphs: [privacyLine],
  },
  {
    heading: "Changes to this policy",
    paragraphs: ["If we change this policy, we will publish the new version here and update the date at the top."],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="6 December 2026"
<<<<<<< HEAD
      intro="This policy explains what information this website collects, why we use it, who receives it and the choices you have."
=======
      intro="This page explains what information we store, who can see it, and how to ask us to change it."
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
      sections={sections}
    />
  );
}
