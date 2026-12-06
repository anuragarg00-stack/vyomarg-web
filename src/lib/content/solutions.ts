import type { Solution, SolutionSlug } from "./types";

import moreLeads from "./solutions/more-leads";
import stalledSales from "./solutions/stalled-sales";
import websiteConversion from "./solutions/website-conversion";
import adSpend from "./solutions/ad-spend";
import buildSoftware from "./solutions/build-software";
import useAi from "./solutions/use-ai";
import teamWithoutHiring from "./solutions/team-without-hiring";

/** Every pain point, in the plan's order. */
export const solutions: Solution[] = [moreLeads, stalledSales, websiteConversion, adSpend, buildSoftware, useAi, teamWithoutHiring];

<<<<<<< HEAD
export function getSolution(slug: string): Solution | undefined {
  return solutions.find((item) => item.slug === slug);
}

export function solutionBySlug(slug: SolutionSlug): Solution {
  const found = getSolution(slug);
  if (!found) throw new Error(`No solution called ${slug}`);
  return found;
=======
export const solutions: Solution[] = [
  {
    slug: "erp-software",
    name: "ERP and software vendors",
    short: "Put manufacturers, corporates and exporters at the top of your list.",
    icon: SpotFactory,
    headline: { text: "Call your best", emph: "ERP matches first." },
    intro:
      "The ERP score looks for manufacturers, corporates and exporters, along with other details on file. Sort by it and start at the top.",
    recipe: [
      { label: "Company type", value: "Manufacturer, Corporate, Exporter" },
      { label: "Phone number", value: "With" },
      { label: "Sort by", value: "ERP, high to low" },
    ],
    hero: { kind: "screen", name: "leadsErp" },
    problems: [
      {
        icon: SpotQuestion,
        title: "Every name looks the same",
        body: "A plain list doesn't tell you which companies are closest to the ones you sell to.",
      },
      {
        icon: SpotMask,
        title: "You pay for names you won't call",
        body: "Buying a whole list means paying for every company that was never a fit.",
      },
      {
        icon: SpotTarget,
        title: "The best calls come too late",
        body: "When a list is in no useful order, good prospects can sit at the bottom for weeks.",
      },
    ],
    blocks: [
      {
        feature: "lead-scores",
        eyebrow: "Rank",
        title: "Let the ERP score set the order",
        body: "It adds points for the type of company and for a few other details on file.",
        points: [
          "Manufacturers, corporates and exporters score higher",
          "A website on file and two or more phone numbers add points",
          "For some lists, a landline and certain words in the list's name can add points too",
          "At 80 or more, the recommendation is ERP System, unless a very high Loyaltyiz score in a target industry comes first",
        ],
        visual: { kind: "score-table", sort: "erp" },
      },
      {
        feature: "unlock-contacts",
        eyebrow: "Unlock",
        title: "Unlock only the ones you will call",
        body: "Check the scores and how many phone numbers are on file before you use any credits.",
        points: [
          "See the cost and your new balance before you confirm",
          "Get every phone number and email on the record",
          "Open or download the record again for free",
        ],
        visual: { kind: "crop", name: "exportDialog" },
      },
    ],
    note: {
      title: "What the ERP score can't tell you",
      body: "It doesn't know a company's size, how many sites it has or which software it uses. The ERP scores we work out reach 80 only when the list's name includes “corporate” or “industrial”. Otherwise they stop at 70, or at 40 for some lists. Use the score to choose who to call first, and let the call answer the rest.",
    },
    features: ["lead-scores", "lead-search", "unlock-contacts"],
    seoTitle: "Lead lists for ERP and software vendors",
    seoDescription:
      "Find manufacturers, corporates and exporters, sort them by ERP score, and pay only for the records you choose to unlock.",
  },
  {
    slug: "web-agencies",
    name: "Web and digital agencies",
    short: "Start with companies that have no website on file.",
    icon: SpotBrowser,
    headline: { text: "Find companies with", emph: "no website on file." },
    intro:
      "The Website score favours companies with no website in our records, especially in consumer-facing industries. Sort by it to build your list of pitches.",
    recipe: [
      { label: "Website", value: "Without" },
      { label: "Phone number", value: "With" },
      { label: "Sort by", value: "Web, high to low" },
    ],
    hero: { kind: "screen", name: "leadsWeb" },
    problems: [
      {
        icon: SpotSearch,
        title: "Prospecting takes hours",
        body: "Looking up companies one at a time to see whether they have a website eats up your day.",
      },
      {
        icon: SpotPin,
        title: "Your best clients are local",
        body: "General lists make it hard to focus on the cities and industries where you already have work to show.",
      },
      {
        icon: SpotQuestion,
        title: "It is hard to know where to start",
        body: "Without an order, the companies you are most likely to help are mixed in with the rest.",
      },
    ],
    blocks: [
      {
        feature: "lead-search",
        eyebrow: "Filter",
        title: "Show companies without a website on file",
        body: "Combine the website filter with an industry and a place to get a list you can work through.",
        points: [
          "Set Website to Without, and Phone number to With",
          "Choose an industry where you have work to show, such as furniture or apparel",
          "Add a state or city",
        ],
        visual: { kind: "crop", name: "filtersWeb" },
      },
      {
        feature: "lead-scores",
        eyebrow: "Rank",
        title: "Sort by Website score",
        body: "The score adds points when no website is on file, and more when the company matches what it looks for.",
        points: [
          "Manufacturers and corporates get extra points",
          "So do consumer-facing industries such as apparel, furniture and interiors",
          "With no website on file, a score of 85 or more can make Website Dev the recommendation",
        ],
        visual: { kind: "score-table", sort: "website" },
      },
    ],
    note: {
      title: "Search for the company before you call",
      body: "“No website” means that none is marked on our record. Nothing visits the web to check, so the company may have one. For some lists, a company can be marked this way even when our record has its web address. A quick search first keeps you from pitching a website to a company that already has one.",
    },
    features: ["lead-search", "lead-scores", "exports"],
    seoTitle: "Find companies with no website on file",
    seoDescription:
      "For web and digital agencies: filter for companies with no website on file, sort by Website score, and unlock only the records you choose.",
  },
  {
    slug: "loyalty-programmes",
    name: "Loyalty programmes",
    short: "Find manufacturers and dealers in the industries you focus on.",
    icon: SpotGift,
    headline: { text: "Find dealers and manufacturers", emph: "that fit." },
    intro:
      "The Loyaltyiz score looks for manufacturers and dealers in industries such as building materials, furniture, electricals and stone.",
    recipe: [
      { label: "Company type", value: "Manufacturer, Dealer" },
      { label: "Industry", value: "Building Materials" },
      { label: "Sort by", value: "Loyaltyiz, high to low" },
    ],
    hero: { kind: "screen", name: "leadsLoyalty" },
    problems: [
      {
        icon: SpotStore,
        title: "Dealer networks are spread out",
        body: "The companies you need may be spread across many cities, with no single list that covers them.",
      },
      {
        icon: SpotFilter,
        title: "Only some industries fit",
        body: "Your programme suits certain industries, but general lists mix in all the others.",
      },
      {
        icon: SpotTarget,
        title: "Every call takes time",
        body: "It pays to speak to the closest matches first.",
      },
    ],
    blocks: [
      {
        feature: "lead-scores",
        eyebrow: "Rank",
        title: "Sort by Loyaltyiz score",
        body: "The more points a company's industry, type and other details get, the higher it ranks.",
        points: [
          "Building materials, paint, tiles, bathware and hardware add the most points",
          "Electricals, furniture, interiors, marble, stone and granite add points as well",
          "Manufacturers get more points than dealers",
          "Retailers and proprietorships lose points",
        ],
        visual: { kind: "score-table", sort: "loyaltyiz" },
      },
      {
        feature: "lead-search",
        eyebrow: "Narrow",
        title: "Focus on one industry at a time",
        body: "Choose an industry, add a state or city, and pick more than one company type if you need to.",
        points: [
          "Seven company types, including Manufacturer, Dealer and Retailer",
          "A minimum Loyaltyiz score, if you want a shorter list",
          "Only companies with a phone number on file, if you prefer",
        ],
        visual: { kind: "crop", name: "filtersLoyalty" },
      },
    ],
    note: {
      title: "Choosing a minimum score",
      body: "The Loyaltyiz scores we work out go up to 80. If you set the minimum to 85 or more, you'll see only records whose score came with an imported list. Unless a list supplied its own scores, every manufacturer and dealer in the target industries gets at least 40, so start there. At 70, you would miss many of them, including every dealer in furniture, electricals, interiors and stone. The score matches parts of words, so “Textile” counts as “tile”.",
    },
    features: ["lead-scores", "lead-search", "unlock-contacts"],
    seoTitle: "Lead lists for loyalty programmes",
    seoDescription:
      "Find manufacturers and dealers in building materials, furniture, electricals and more, and sort them by Loyaltyiz score.",
  },
  {
    slug: "b2b-sales",
    name: "B2B sales",
    short: "Turn a place and an industry into a list you can call.",
    icon: SpotTeam,
    headline: { text: "From a territory", emph: "to a call list." },
    intro:
      "Pick a place, an industry and the types of company you sell to. Check the results for free, then download the records you want to call.",
    recipe: [
      { label: "State and city", value: "Your territory" },
      { label: "Industry", value: "The one you sell to" },
      { label: "Phone number", value: "With" },
    ],
    hero: { kind: "screen", name: "leadsB2b" },
    problems: [
      {
        icon: SpotPin,
        title: "A new territory, no list",
        body: "Moving into a new city often means building a list of companies from nothing.",
      },
      {
        icon: SpotMask,
        title: "You can't look before you buy",
        body: "A bought list often hides what is inside until you have paid for all of it.",
      },
      {
        icon: SpotWorkflow,
        title: "Your CRM needs a clean file",
        body: "Copying companies across one by one is slow, and it's easy to miss some.",
      },
    ],
    blocks: [
      {
        feature: "lead-search",
        eyebrow: "Build",
        title: "Combine filters to match your territory",
        body: "Start broad and add one filter at a time. The number of matches updates as you go.",
        points: [
          "Filter by state, city, industry and company type",
          "Keep only companies with a phone number or contact name on file",
          "Search by company, contact name, phone number, city or industry",
        ],
        visual: { kind: "crop", name: "filtersB2b" },
      },
      {
        feature: "exports",
        eyebrow: "Download",
        title: "Take the records you want to call",
        body: "Select up to 50 records at a time and download them as Excel or CSV, ready to import into your CRM.",
        points: [
          "See what the download will cost before any credits are used",
          "Records you have already unlocked are free",
          "Every file has the same 20 columns",
        ],
        visual: { kind: "crop", name: "exportDialog" },
      },
    ],
    note: {
      title: "One account per person",
      body: "Each account has its own credits and unlocked records, and there are no shared or team accounts yet. If two people unlock the same record, each of them pays for it.",
    },
    features: ["lead-search", "exports", "call-feedback"],
    seoTitle: "B2B lead lists by territory and industry",
    seoDescription:
      "Filter companies by place, industry and type, check the results for free, and download the records you choose as Excel or CSV.",
  },
  {
    slug: "dealer-networks",
    name: "Manufacturers and brands",
    short: "Look for dealers and retailers in the places you want to grow.",
    icon: SpotStore,
    headline: { text: "Look for dealers in", emph: "your next market." },
    intro:
      "Filter by company type, industry and place to find the dealers, retailers and exporters in our records. Then unlock the ones you want to speak to.",
    recipe: [
      { label: "Company type", value: "Dealer, Retailer" },
      { label: "Industry", value: "Yours" },
      { label: "State and city", value: "Where you want to grow" },
    ],
    hero: { kind: "screen", name: "leadsDealers" },
    problems: [
      {
        icon: SpotPin,
        title: "You don't know the local dealers",
        body: "In a new city, it can take time to find out who already sells products like yours.",
      },
      {
        icon: SpotCompass,
        title: "It is hard to compare places",
        body: "You may be choosing between cities without knowing how many companies you could approach in each.",
      },
      {
        icon: SpotChecklist,
        title: "First calls are easy to lose",
        body: "If some numbers don't work, you need a way to avoid calling them again.",
      },
    ],
    blocks: [
      {
        feature: "lead-search",
        eyebrow: "Find",
        title: "Choose the kind of company you need",
        body: "Pick one company type or several, then add your industry and the place you are looking at.",
        points: [
          "Types include Dealer, Retailer, Exporter and Manufacturer",
          "Change the city to compare how many matching records each place has",
          "Choose records with a contact name on file, if you want to ask for someone by name",
        ],
        visual: { kind: "crop", name: "filtersDealers" },
      },
      {
        feature: "call-feedback",
        eyebrow: "Follow up",
        title: "Remember which numbers didn't work",
        body: "Flag a number, and it stays red when you come back to the list.",
        points: [
          "Flag or unflag a number with one click",
          "Other customers can't see your flags",
          "Tell our data team about wrong numbers or details",
        ],
        visual: { kind: "crop", name: "feedback" },
      },
    ],
    note: {
      title: "Company types are a starting point",
      body: "A company's type comes from the imported list or from words in its name, so it can be wrong. If neither gives one of our seven types, it says Proprietorship, so the Dealer filter can miss some dealers and distributors. Check the type on your first call. The number of matches also covers only our records, not every dealer in a city. It counts records, so a company can be counted more than once.",
    },
    features: ["lead-search", "unlock-contacts", "call-feedback"],
    seoTitle: "Find dealers and retailers by place and industry",
    seoDescription:
      "Filter our records for dealers, retailers and exporters by industry and place, then unlock the companies you want to speak to.",
  },
];

export function solutionBySlug(slug: string): Solution | undefined {
  return solutions.find((s) => s.slug === slug);
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
}
