import type { Metadata } from "next";

import { calendarProviders, LegalLink, LegalPage, type LegalSection } from "@/components/sections/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { listText } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Cookie policy",
  description: siteConfig.analyticsId
    ? "What this website stores on your device and why, how analytics runs only if you agree to it, and how to change your choice at any time."
    : "What this website stores on your device and why: it sets no cookies of its own and uses no analytics or advertising trackers.",
  path: "/cookies",
  noindex: true,
});

/*
 * A draft for the owner's lawyer, checked against Consent.tsx and
 * CalendarEmbed.tsx on 6 December 2026. Without an analytics ID the site sets
 * no cookies and stores nothing, so the analytics sections show only when
 * siteConfig.analyticsId is set.
 */

const { analyticsId } = siteConfig;
const { email } = siteConfig.contact;

const providers = calendarProviders;
const provider = listText(providers);
const calendar = providers.length > 0;

const contactUs = <LegalLink href="/contact">contact us</LegalLink>;

const withAnalytics: LegalSection[] = [
  {
    heading: "What we store",
    paragraphs: ["This website can store two things on your device:"],
    list: [
      "Your cookie choice. When you answer the cookie question, your browser's local storage remembers whether you said yes or no, so we don't ask again on every page. Local storage is a small store kept by your browser and, unlike a cookie, it isn't sent to us. The item is named vy-consent, and it stays until you clear your browser's storage.",
      "Analytics cookies, only if you say yes. Google Analytics sets cookies named _ga and _ga_ followed by an ID, which let it count visits and see which pages people read.",
    ],
    after: `Nothing else on this website uses cookies${calendar ? ", apart from the booking calendar if you open it (see below)" : ""}. Its fonts and images come from the website itself, not from other companies.`,
  },
  {
    heading: "Analytics",
    paragraphs: [
      "We use Google Analytics to understand how people use this website, so that we can improve it. It loads only after you choose “Allow analytics”. Until you choose, or if you choose “No thanks”, it doesn't load and sets no cookies.",
      "Google Analytics sets these cookies to last up to 2 years, counted from your last visit. Google's own privacy policy covers the information Google Analytics collects.",
    ],
  },
  {
    heading: "Changing your choice",
    paragraphs: [
      "You can change your answer at any time with “Cookie settings” at the bottom of any page. If you turn analytics off, we remove its cookies and the page reloads without it.",
      "Your browser's settings also let you delete the cookies and local storage this website has left, at any time.",
    ],
  },
];

const withoutAnalytics: LegalSection[] = [
  {
    heading: "What we store",
    paragraphs: [
      "This website doesn't set any cookies of its own, and it doesn't store anything else on your device. It has no analytics or advertising trackers.",
      "Its fonts and images come from the website itself, not from other companies.",
    ],
  },
  {
    heading: "If we add analytics",
    paragraphs: ["If we start measuring visits, we will ask for your permission first and update this page."],
  },
];

const sections: LegalSection[] = [
  ...(analyticsId ? withAnalytics : withoutAnalytics),
  ...(calendar
    ? [
        {
          heading: providers.length > 1 ? "The booking calendars" : "The booking calendar",
          paragraphs: [
            providers.length > 1
              ? `The booking calendars are run by ${provider}. Each loads only when you choose to show it, so until then nothing is sent to either company and no cookies are set. Once a calendar loads, the company that runs it may set cookies of its own, and its own cookie and privacy policies apply.`
              : `The booking calendar is run by ${provider}. It loads only when you choose to show it, so until then nothing is sent to ${provider} and no cookies are set. Once it loads, ${provider} may set cookies of its own, and its own cookie and privacy policies apply.`,
          ],
        },
      ]
    : []),
  {
    heading: "Questions",
    paragraphs: [
      <>
        Our <LegalLink href="/privacy">privacy policy</LegalLink> explains how we handle the information you send us. If
        you have a question about cookies, please {contactUs}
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

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie policy"
      updated="6 December 2026"
      intro={
        analyticsId
          ? "This page explains what this website stores on your device, why, and how you can change your choice."
          : "This page explains what this website stores on your device, and why."
      }
      sections={sections}
    />
  );
}
