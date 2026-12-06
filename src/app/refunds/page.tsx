import type { Metadata } from "next";

import { LegalLink, LegalPage, type LegalSection } from "@/components/sections/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Refund policy",
  description: `Our refund policy for work with ${siteConfig.name} isn't published yet. Until it is, this page explains what applies and how to raise a concern.`,
  path: "/refunds",
  noindex: true,
});

/*
 * A draft for the owner's lawyer. The refund policy itself is the owner's
 * decision and hasn't been made. Until it is, this page settles nothing: any
 * cancellation or refund terms are whatever the client's proposal says.
 */

const { email } = siteConfig.contact;

const contactUs = <LegalLink href="/contact">contact us</LegalLink>;

const sections: LegalSection[] = [
  {
    heading: "The Free Growth Audit",
    paragraphs: ["The Free Growth Audit costs nothing, so there is nothing to pay or refund."],
  },
  {
    heading: "Paid work",
    paragraphs: [
      "Until we publish this policy, any terms about cancelling or refunds are the ones in your proposal.",
      "Nothing on this page affects any rights you have by law.",
    ],
  },
  {
    heading: "If something isn't right",
    paragraphs: [
      <>
        If you are unhappy with the work, or think you have been charged the wrong amount, please {contactUs}
        {email ? (
          <>
            {" "}
            or email{" "}
            <a href={`mailto:${email}`} className="font-medium text-brand-700 underline underline-offset-4 hover:text-brand-600">
              {email}
            </a>
          </>
        ) : null}
        . Tell us which project it is about, what is wrong, and the date and amount of any payment.
      </>,
      "Please don't send card or bank details in a message.",
    ],
  },
  {
    heading: "Still to be added",
    paragraphs: [
      "Before this page is final, we will add our refund and cancellation policy for each way of working: fixed projects, monthly retainers and dedicated teams. It will cover:",
    ],
    list: [
      "for a fixed project, what happens if you cancel before the work is finished",
      "for a monthly retainer or a dedicated team, how to stop and any notice needed",
      "whether any payment can be refunded, and how",
    ],
  },
];

export default function RefundsPage() {
  return (
    <LegalPage
      title="Refund policy"
      updated="6 December 2026"
      intro="We haven't published our refund policy yet. Until we do, this page explains what applies and how to raise a concern."
      sections={sections}
    />
  );
}
