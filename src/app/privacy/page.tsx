import type { Metadata } from "next";

import { calendarProviders, LegalLink, LegalPage, type LegalSection } from "@/components/sections/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { listText } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Privacy policy",
  description: `How ${siteConfig.name} handles your information when you visit this website or contact us: what we collect, why, who receives it and your rights.`,
  path: "/privacy",
  noindex: true,
});

/*
 * A draft for the owner's lawyer. Every statement was checked against the code
 * on 6 December 2026: the forms and their rate limit in
 * src/app/actions/contact.ts, the consent banner in Consent.tsx and the
 * calendar in CalendarEmbed.tsx. When the site changes, change this too, and
 * the cookie policy with it.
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
        ? `This website is run by ${legalName}${address ? `, ${address}` : ""}. ${legalName} decides how the information you give us here is used, which makes it the “controller” of that information under data protection law. In this policy, “we” and “us” mean ${legalName}.`
        : `We will add the registered name and address of the business that runs ${name} before this policy is final. That business decides how the information you give us here is used, which makes it the “controller” of that information under data protection law.`,
      ...(legalName && !address ? ["We will add our registered address before this policy is final."] : []),
      "We will also add whether we have a representative in the UK and in the EU, and how to reach them, before this policy is final.",
    ],
  },
  {
    heading: "When you visit this website",
    paragraphs: [
      "Each time you open a page, your browser sends the company that hosts this website your IP address (the number that identifies your internet connection) and details such as your browser and the page you asked for. We will add whether, and for how long, it keeps these in its logs before this policy is final.",
    ],
  },
  {
    heading: "What we collect",
    paragraphs: [
      "When you use a form on this website to send us a message, ask for a call or ask for a Free Growth Audit, the form sends us:",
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
      "Data protection law, such as the UK and EU General Data Protection Regulation (GDPR), says we need a legal reason, called a legal basis, for each way we use your information. Ours are:",
    ],
    list: [
      "Replying to your message, arranging the call you asked for, and using what you tell us on the call to prepare your Free Growth Audit or a proposal. Our legal basis is taking the steps you have asked for before a possible contract, and our legitimate interest in answering enquiries about our work.",
      "Running this website and keeping it secure. Our legal basis is our legitimate interest in a working, safe website.",
      "Limiting repeated messages, to protect our forms from misuse. Our legal basis is our legitimate interest in keeping this website working and safe.",
      ...(analyticsId
        ? ["Measuring visits with Google Analytics. Our legal basis is your consent, which you can withdraw at any time."]
        : []),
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
      `We haven't yet decided how long we keep your messages${analyticsId ? " and analytics information" : ""}. We will add this before this policy is final.`,
      "The IP addresses and email addresses our server uses to limit repeated messages are kept only in its memory, for no more than about 20 minutes.",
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
      intro="This policy explains what information this website collects, why we use it, who receives it and the choices you have."
      sections={sections}
    />
  );
}
