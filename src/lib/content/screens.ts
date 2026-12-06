import type { StaticImageData } from "next/image";

import analytics from "@/assets/screens/bd-analytics.jpg";
import dashboard from "@/assets/screens/bd-dashboard.jpg";
import exportDialog from "@/assets/screens/bd-export.jpg";
import lead from "@/assets/screens/bd-lead.jpg";
import leadsB2b from "@/assets/screens/bd-leads-b2b.jpg";
import leadsDealers from "@/assets/screens/bd-leads-dealers.jpg";
import leadsErp from "@/assets/screens/bd-leads-erp.jpg";
import leadsLoyalty from "@/assets/screens/bd-leads-loyalty.jpg";
import leadsWeb from "@/assets/screens/bd-leads-web.jpg";
import leads from "@/assets/screens/bd-leads.jpg";
import masked from "@/assets/screens/bd-masked.jpg";
import partial from "@/assets/screens/bd-partial.jpg";
import phoneLead from "@/assets/screens/bd-phone-lead.jpg";
import phoneRecharge from "@/assets/screens/bd-phone-recharge.jpg";
import purchased from "@/assets/screens/bd-purchased.jpg";
import select from "@/assets/screens/bd-select.jpg";
import usage from "@/assets/screens/bd-usage.jpg";

/*
 * Screens of the console, captured from the running product with invented
 * companies. Scores come from the product's own scoring rules, masked values
 * from its own masking rules. The phone numbers shown in full are placeholders
 * (+91 98765 43210, and +91 00000 00000 for a second number), and the web
 * addresses use the reserved .example domain.
 *
 * Two parts of the console are kept out of every picture on purpose, because
 * each shows one customer's input to the others: notes on a lead, and the
 * "Search trends" chart in Analytics. Leave them out until that changes.
 *
 * To refresh them after a product change, see "Product screens" in the README.
 */

export type Screen = {
  /** Shown in the window's title bar. */
  title: string;
  image: StaticImageData;
  alt: string;
};

/** Part of a screen, in percent of the full image. */
export type Crop = { x: number; y: number; w: number; h: number };

export const screens = {
  leads: {
    title: "Leads",
    image: leads,
    alt: "The Leads screen: filters on the left, and a table of companies with location, industry, masked or unlocked phone numbers, four scores and a recommendation for each.",
  },
  // One for each solution page, with that page's filters and sorting.
  leadsErp: {
    title: "Leads",
    image: leadsErp,
    alt: "The Leads screen filtered to manufacturers, corporates and exporters with a phone number, sorted by ERP score from high to low.",
  },
  leadsWeb: {
    title: "Leads",
    image: leadsWeb,
    alt: "The Leads screen filtered to companies with a phone number and no website, sorted by Web score from high to low.",
  },
  leadsLoyalty: {
    title: "Leads",
    image: leadsLoyalty,
    alt: "The Leads screen filtered to manufacturers and dealers in building materials, sorted by Loyaltyiz score from high to low.",
  },
  leadsB2b: {
    title: "Leads",
    image: leadsB2b,
    alt: "The Leads screen filtered to manufacturing companies with a phone number in Pune, Maharashtra.",
  },
  leadsDealers: {
    title: "Leads",
    image: leadsDealers,
    alt: "The Leads screen filtered to building materials dealers and retailers in Maharashtra.",
  },
  lead: {
    title: "Lead details",
    image: lead,
    alt: "Lead details for an unlocked company: contact name, phone numbers, email and website, feedback buttons with a reply from the team, address and the four scores.",
  },
  masked: {
    title: "Lead details",
    image: masked,
    alt: "Lead details before unlocking: the owner, phone, email and address are masked, with a button to reveal them for one credit. The four scores are visible.",
  },
  select: {
    title: "Leads",
    image: select,
    alt: "The Leads screen with five companies ticked and the CSV and Excel buttons showing a count of five.",
  },
  exportDialog: {
    title: "Confirm credit usage",
    image: exportDialog,
    alt: "A confirmation before a download: five records selected, two already unlocked and free, so three credits will be used.",
  },
  partial: {
    title: "Confirm credit usage",
    image: partial,
    alt: "A confirmation when the balance does not cover everything: with two credits left, four of the five selected records can be downloaded.",
  },
  purchased: {
    title: "Purchased leads",
    image: purchased,
    alt: "The Purchased leads screen: three companies already unlocked, shown with full contact details, free to view and export again.",
  },
  dashboard: {
    title: "Dashboard",
    image: dashboard,
    alt: "The customer dashboard: credit balance, credits used, records viewed and unlocked, a chart of daily record access and a breakdown of credits added and spent.",
  },
  analytics: {
    title: "Analytics",
    image: analytics,
    alt: "The Analytics screen: average scores, companies by recommendation, the spread of each score, and companies by industry and state.",
  },
  usage: {
    title: "Credit usage",
    image: usage,
    alt: "The Credit usage screen: balance, credits bought and used, records unlocked, and a dated list of changes with the balance after each one.",
  },
  phoneLead: {
    title: "Lead details",
    image: phoneLead,
    alt: "Lead details on a phone: company, owner, phone number, feedback buttons, address and scores.",
  },
  phoneRecharge: {
    title: "Add credits",
    image: phoneRecharge,
    alt: "The Add credits screen on a phone: preset amounts from ₹100 to ₹10,000, the credits you would receive for ₹500, and a button to pay with Razorpay.",
  },
} satisfies Record<string, Screen>;

/**
 * Readable close-ups of the screens above. A close-up that shows only a small
 * part of its screen has its own `alt`, describing just that part.
 */
export const crops = {
  filters: {
    screen: screens.leads,
    crop: { x: 0.93, y: 25.23, w: 13.43, h: 62 },
    alt: "The lead filters, with Maharashtra chosen and only records with a phone number shown.",
  },
  exportDialog: { screen: screens.exportDialog, crop: { x: 37.36, y: 23.22, w: 25.28, h: 53.5 } },
  partial: { screen: screens.partial, crop: { x: 37.36, y: 17.22, w: 25.28, h: 65.5 } },
  lead: { screen: screens.lead, crop: { x: 70.2, y: 0, w: 29.8, h: 100 } },
  maskedLead: { screen: screens.masked, crop: { x: 74.12, y: 5.4, w: 25.88, h: 65.2 } },
  feedback: {
    screen: screens.lead,
    crop: { x: 70.2, y: 43.6, w: 29.8, h: 28.4 },
    alt: "Five feedback buttons, and an earlier report marked as resolved, with a reply from the team.",
  },
  scores: {
    screen: screens.lead,
    crop: { x: 70.9, y: 79.6, w: 28.5, h: 20 },
    alt: "A record's four scores: ERP, Loyaltyiz, Website and Confidence.",
  },
  // One filter panel for each solution page, set up the way that page describes.
  filtersWeb: {
    screen: screens.leadsWeb,
    crop: { x: 0.93, y: 25.23, w: 13.43, h: 62 },
    alt: "The lead filters, set to companies with a phone number and no website.",
  },
  filtersLoyalty: {
    screen: screens.leadsLoyalty,
    crop: { x: 0.93, y: 25.23, w: 13.43, h: 62 },
    alt: "The lead filters, set to manufacturers and dealers in building materials.",
  },
  filtersB2b: {
    screen: screens.leadsB2b,
    crop: { x: 0.93, y: 25.23, w: 13.43, h: 62 },
    alt: "The lead filters, set to manufacturing companies in Pune, Maharashtra, with a phone number.",
  },
  filtersDealers: {
    screen: screens.leadsDealers,
    crop: { x: 0.93, y: 25.23, w: 13.43, h: 62 },
    alt: "The lead filters, set to building materials dealers and retailers in Maharashtra.",
  },
  flagsAndFeedback: {
    screen: screens.lead,
    crop: { x: 70.2, y: 27.3, w: 29.8, h: 44.8 },
    alt: "An unlocked record's phone numbers, each with a Not working flag, then the feedback buttons and an earlier report with a reply from the team.",
  },
  contacts: {
    screen: screens.purchased,
    crop: { x: 51, y: 23.6, w: 13, h: 25.2 },
    alt: "Phone numbers on three unlocked records. One number has been flagged as not working: it is red and crossed out.",
  },
  creditFlow: {
    screen: screens.dashboard,
    crop: { x: 69.9, y: 50.6, w: 23.9, h: 36.8 },
    alt: "A chart of credits added and spent over the last 30 days, split into payments, viewed records and downloaded records.",
  },
  creditChanges: {
    screen: screens.usage,
    crop: { x: 73.4, y: 30.2, w: 25.8, h: 50 },
    alt: "A list of credit changes, each with the number of records, the credits used or added, and the balance afterwards.",
  },
  companyMix: {
    screen: screens.analytics,
    crop: { x: 21.5, y: 30.2, w: 28.7, h: 36.6 },
    alt: "A chart of companies by recommended service: ERP System, Website Dev, Loyaltyiz, Nurture and High Priority.",
  },
} satisfies Record<string, { screen: Screen; crop: Crop; alt?: string }>;

export type ScreenName = keyof typeof screens;
export type CropName = keyof typeof crops;
