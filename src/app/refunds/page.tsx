import type { Metadata } from "next";

import { LegalLink, LegalPage, type LegalSection } from "@/components/sections/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Refunds and cancellations",
  description: "What happens to failed payments and used credits, and how to get help with a Business Data payment.",
  path: "/refunds",
  noindex: true,
});

const contact = <LegalLink href="/contact">contact us</LegalLink>;

/*
 * The refund policy itself is the owner's decision and hasn't been made. The
 * product can't issue refunds: any would be made in Razorpay, and the customer's
 * credits adjusted by a Super Admin.
 */
const sections: LegalSection[] = [
  {
    heading: "Cancellations",
    paragraphs: [
      "There is no subscription to cancel, and nothing renews. Each time you add credits, you make a one-time payment.",
    ],
  },
  {
    heading: "If a payment fails",
    paragraphs: [
      "No credits are added when a payment fails or you close the payment window without paying. The attempt may still appear in Billing History.",
      <>
        If money has left your account but your credits haven&apos;t arrived, check the status in Billing History. If it
        still doesn&apos;t show as paid, please {contact} and include the Razorpay reference shown there. Please don&apos;t
        send your card details.
      </>,
    ],
  },
  {
    heading: "Credits you have used",
    paragraphs: [
      "Once you unlock a record, its credits have been used. They aren't returned if a phone number, email or other detail turns out to be wrong. Flagging a number or sending feedback doesn't return them either.",
      "Before you pay, you can see how many phone numbers are on file, and you can filter for records that have one. On some lists, a placeholder such as “N/A” can count as a phone number, so look at the masked numbers too.",
    ],
  },
  {
    heading: "Credits you haven't used",
    paragraphs: [
      "Credits don't expire. We haven't finalised our policy on refunds for unused credits, and we will add it here before this page is final.",
    ],
  },
  {
    heading: "Something wrong with a payment?",
    paragraphs: [
      <>
        If you think you were charged twice, or the amount is wrong, please {contact}. Tell us the date and amount, and
        include the Razorpay reference if you have it.
      </>,
    ],
  },
];

export default function RefundsPage() {
  return (
    <LegalPage
      title="Refunds and cancellations"
      updated="6 December 2026"
      intro="This page covers payments that fail, credits you have used, and what to do if something goes wrong with a payment."
      sections={sections}
    />
  );
}
