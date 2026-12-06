import {
  SpotChart,
  SpotChecklist,
  SpotCompass,
  SpotFlag,
  SpotGauge,
  SpotInbox,
  SpotLaptop,
  SpotLedger,
  SpotPin,
  SpotPrivacy,
  SpotQuestion,
  SpotRupee,
  SpotSheet,
  SpotTarget,
  SpotTelescope,
  SpotTrend,
  SpotUnlock,
  SpotWorkflow,
} from "@/components/illustrations/spots";

import { recordPriceText } from "@/lib/site";

import type { Feature } from "./types";

/*
 * Every statement here was checked against the console's code. Before adding
 * one, check it too: several things people expect from a lead tool (calling or
 * WhatsApp from the app, a sales pipeline, reminders, team accounts, refunds
 * for wrong numbers) are not in the product. The README lists them.
 */

export const features: Feature[] = [
  {
    slug: "lead-search",
    name: "Lead search",
    inText: "lead search",
    short: "One search box, clear filters and a running count of matches.",
    icon: SpotTelescope,
    tone: "mist",
    headline: { text: "Search the way", emph: "you sell." },
    intro:
      "Look up companies by name, contact name, phone number, city or industry. Then narrow the list by place, type and what is on file. None of it uses credits.",
    hero: { kind: "screen", name: "leads" },
    whatIs: {
      title: "What is lead search?",
      body: [
        "It is the Leads screen: one search box, a panel of filters and a table of matching companies. Results refresh when you pause typing, and the number of matches updates as you add or remove filters.",
        "You need an account to search, and the account is free.",
      ],
    },
    blocks: [
      {
        eyebrow: "Filters",
        title: "Start with companies you can sell to",
        body: "Different kinds of filter work together to narrow the list. If you choose several company types, you see companies of any of those types.",
        points: [
          "Industry, state and city, from ready-made lists",
          "Seven company types, and you can pick several at once",
          "With or without a phone number, website or contact name on file",
          "A minimum for any of the four scores",
          "Every active filter in view, each removed with one click",
        ],
        visual: { kind: "crop", name: "filters" },
      },
      {
        eyebrow: "Results",
        title: "Put the best matches at the top",
        body: "Sort the list by the score that matters to you, then work your way down.",
        points: [
          "Sort by company name or by any of the four scores",
          "Show or hide any of 19 optional columns",
          "See 10 to 50 companies on a page",
          "Always know how many records match",
        ],
        visual: { kind: "score-table", sort: "website" },
      },
      {
        eyebrow: "Before you pay",
        title: "Look at any record for free",
        body: "Click a company's row to open its record for free. See who the company is and how many phone numbers are on file, then decide whether to unlock it. On a locked record, the “View details” button starts an unlock and shows the cost before you confirm.",
        points: [
          "Company name and type, plus its industry, city and state where we have them",
          "All four scores and the recommendation",
          "How many phone numbers the record has",
          "Contact details stay partly masked until you unlock the record",
        ],
        visual: { kind: "crop", name: "maskedLead" },
      },
    ],
    highlights: [
      {
        icon: SpotPin,
        title: "Ready-made lists",
        body: "Pick from 11 industries, 7 states and 8 cities. For anything else, use the search box.",
      },
      {
        icon: SpotLaptop,
        title: "Nothing to install",
        body: "Business Data runs in your browser, with light and dark themes.",
      },
      {
        icon: SpotInbox,
        title: "Your records, kept together",
        body: "Purchased Leads lists every record you have unlocked, with its own search and filters.",
      },
    ],
    faqs: [
      {
        q: "Does searching cost anything?",
        a: "No. Searching, filtering, sorting and opening a record are free. You use credits only to reveal a record's contact details, or to download a record you haven't unlocked yet.",
      },
      {
        q: "Which places and industries can I filter by?",
        a: "Seven states (Gujarat, Maharashtra, Delhi, Karnataka, Tamil Nadu, Rajasthan and Punjab), eight cities (Mumbai, Surat, Ahmedabad, Pune, Chennai, Ludhiana, Bangalore and Delhi) and 11 industries, including building materials, furniture, electricals and apparel. To look for other cities or industries, type them in the search box.",
      },
      {
        q: "Why might a filter miss a company?",
        a: "The industry, state and city filters look for an exact match with the text on the record. If a record says Bengaluru, the Bangalore filter won't find it, so try searching for the other spelling. Some records may also have a district name as their city.",
      },
      {
        q: "Why can't I find a phone number?",
        a: "Search compares what you type with the number as it is saved. Try it with and without spaces, or with +91 at the start.",
      },
      {
        q: "How is a company's type decided?",
        a: "It comes from the list the record was imported from, or is worked out from words in the company's name. If neither gives one of our seven types, it says Proprietorship. Use it as a starting point, not as an official classification.",
      },
    ],
    related: ["lead-scores", "unlock-contacts", "exports"],
    seoTitle: "Lead search and filters",
    seoDescription:
      "Search companies by name, contact name, phone, city or industry, and filter by place, type, score and the details on file. Searching is free.",
  },
  {
    slug: "lead-scores",
    name: "Lead scores",
    inText: "lead scores",
    short: "Four scores on each record, and one recommendation.",
    icon: SpotGauge,
    tone: "gold",
    headline: { text: "A starting point", emph: "for every call." },
    intro:
      "Each record has four scores from 0 to 100 and one recommendation. Fixed rules choose it, not AI, and you can see and try those rules on this page.",
    hero: { kind: "screen", name: "leadsErp" },
    whatIs: {
      title: "What is a lead score?",
      body: [
        "A score adds up points for what we have on file about a company, such as its type, its industry and whether it has a website. The higher the score, the closer the company is to what that score looks for.",
        "Some imported lists come with scores of their own. When our team imports a list like that directly, those scores can be kept instead of being worked out.",
      ],
    },
    blocks: [
      {
        eyebrow: "In the list",
        title: "Sort by what you sell",
        body: "Scores are free to see, so you can rank a whole list before you spend anything.",
        points: [
          "Click a score's column heading to sort by it",
          "Set a minimum for any score in the filters",
          "For ERP, Loyaltyiz and Web, green means 75 or more and amber means 45 to 74",
          "The recommendation sits beside the scores",
        ],
        visual: { kind: "score-table", sort: "loyaltyiz" },
      },
    ],
    highlights: [
      {
        icon: SpotCompass,
        title: "One recommendation",
        body: "The rules are checked in the same order for every record, and the first match decides.",
      },
      {
        icon: SpotTarget,
        title: "A fit, not a forecast",
        body: "A score shows how closely a company matches. It can't tell you who is ready to buy.",
      },
      {
        icon: SpotQuestion,
        title: "When there is no score",
        body: "A record without saved scores shows 0 and Nurture. A 0 can also mean that some details are missing.",
      },
    ],
    faqs: [
      {
        q: "Are the scores made by AI?",
        a: "No. The scores we work out come from fixed point rules that use only what is in our records. If a list comes with its own scores and we keep them, we don't know how its supplier worked them out.",
      },
      {
        q: "Does a high score mean the company will buy?",
        a: "No. It means the company matches what that score looks for. Use it to decide who to call first.",
      },
      {
        q: "What does the Confidence score mean?",
        a: "For some lists, it adds points for certain words in the name of the list a record came from, and for having a contact name, a phone number and a city or address on file. For other lists, it's 0 unless the list came with its own score or our team recalculates the scores. It doesn't check that those details are correct, and it isn't a probability, even though it's shown as a percentage.",
      },
      {
        q: "What do the recommendations mean?",
        a: "ERP System, Loyaltyiz, Website Dev and Digital Mktg name a service you could offer. High Priority means no service matched, but Confidence is 90 or more. Nurture means that none of the other rules matched. Digital Mktg appears only when an imported list supplied its own Website score.",
      },
      {
        q: "Can I see how a score was worked out?",
        a: "You can see the four scores and the recommendation on every record, and the rules for choosing the recommendation are on this page. The app doesn't list the points behind each score.",
      },
      {
        q: "When do the scores change?",
        a: "When the record is imported again, or when our team recalculates the scores.",
      },
    ],
    related: ["lead-search", "unlock-contacts", "dashboard-analytics"],
    seoTitle: "Lead scores and recommendations",
    seoDescription:
      "Each record has four scores from 0 to 100, and fixed rules choose one recommendation. See the rules, and try them yourself.",
  },
  {
    slug: "unlock-contacts",
    name: "Contact unlocks",
    inText: "unlocking contacts",
    short: "See the cost, confirm, and get the contact details.",
    icon: SpotUnlock,
    tone: "blush",
    headline: { text: "Pay only for the records", emph: "you choose." },
    intro:
      "Contact details are partly masked until you unlock a record. You see the cost before you confirm, and each record is charged only once to your account.",
    hero: { kind: "before-after" },
    whatIs: {
      title: "What happens when you unlock a record?",
      body: [
        "You see what it costs and what your balance will be. When you confirm, you get every phone number and email we have for it, plus the contact name, street address and website where we have them. Some web addresses appear only in the optional Website URL column and in downloads.",
        "It then appears in Purchased Leads. On the same account you can open or download it again without paying, for as long as the record stays in our database.",
      ],
    },
    blocks: [
      {
        eyebrow: "Before you unlock",
        title: "Masked before it reaches your browser",
        body: "On a locked record, our server masks the phone numbers, contact name and street address before sending them. The full values aren't hidden somewhere in the page.",
        points: [
          "The company, its city, its scores and its recommendation stay visible",
          "You can see how many phone numbers are on file",
          "Names keep their first letters, and phone numbers keep some of their digits",
        ],
        visual: { kind: "crop", name: "maskedLead" },
      },
      {
        eyebrow: "When you confirm",
        title: "No surprises in your balance",
        body: "Before any credits are used, you see what you selected, what you already have and how many credits will be used.",
        points: [
          "Records you have already unlocked are free",
          "You see your balance after the charge before you agree to it",
          "If your credits cover only part of a download, you can take just that part",
          "If they don't cover any of it, nothing is charged",
        ],
        visual: { kind: "crop", name: "partial" },
      },
      {
        eyebrow: "Afterwards",
        title: "Everything you have unlocked, in one place",
        body: "Purchased Leads works like the main list, but shows only your unlocked records, with nothing masked.",
        points: [
          "Your latest unlocks come first",
          "Search, filter and sort, just like on Leads",
          "Copy any phone number with one click",
          "Open or download a record again for free",
        ],
        visual: { kind: "crop", name: "contacts" },
      },
    ],
    highlights: [
      {
        icon: SpotRupee,
        title: "Priced per record",
        body: "One price covers everything on the record, whether it has one phone number or several.",
      },
      {
        icon: SpotWorkflow,
        title: "View it or download it",
        body: "Both use the same unlock. Pay for one, and the other is free.",
      },
      {
        icon: SpotChecklist,
        title: "Filter for phone numbers first",
        body: "Show only the records that have a phone number on file before you choose one to unlock.",
      },
    ],
    faqs: [
      {
        q: "What do I get when I unlock a record?",
        a: `Every phone number and email we have for it, plus the contact name, street address and website where we have them. Some web addresses appear only in the optional Website URL column and in downloads. At the current price, unlocking a record costs ${recordPriceText()}.`,
      },
      {
        q: "Can a record have no phone number?",
        a: "Yes, and some have no email either. Unlocking one of those costs the same. The number of phone numbers is shown before you pay, and you can filter for records that have one. Look at the masked numbers too, because a placeholder such as “N/A” can be counted as one.",
      },
      {
        q: "Have the phone numbers been verified?",
        a: "No. We don't call or test them, so some won't work. When you find one, you can flag it and tell us.",
      },
      {
        q: "Can one company have more than one record?",
        a: "Yes. Records are separate when the company name, city, contact name or email is different, and each one is unlocked on its own.",
      },
      {
        q: "Am I the only one who can unlock a record?",
        a: "No. Records aren't exclusive, so other customers can unlock them too.",
      },
      {
        q: "Can a colleague use the records I unlock?",
        a: "Unlocked records belong to the account that paid for them. There are no shared or team accounts at the moment.",
      },
      {
        q: "Do I get a credit back if a number doesn't work?",
        a: "No. Flagging a number or sending feedback doesn't return credits.",
      },
    ],
    related: ["call-feedback", "exports", "lead-search"],
    seoTitle: "Unlock contact details, one record at a time",
    seoDescription:
      "See the cost before you confirm, and pay for each record only once. After that, opening or downloading it again is free.",
  },
  {
    slug: "call-feedback",
    name: "Flags and feedback",
    inText: "flags and feedback",
    short: "Flag numbers that don't work, and tell us how calls went.",
    icon: SpotFlag,
    tone: "blush",
    headline: { text: "Don't call the same dead number", emph: "twice." },
    intro:
      "Some numbers won't work. Flag one, and it turns red wherever that record appears. If there is more to say, send feedback. Any reply appears on the same record.",
    hero: { kind: "crop", name: "flagsAndFeedback" },
    whatIs: {
      title: "What are flags and feedback?",
      body: [
        "A flag is your own reminder that a number doesn't work. Feedback is a message to the team that looks after the data, about one number or the whole record.",
        "The team reviews feedback by hand, marks each report as open or resolved, and can send a reply. Both are available on records you have unlocked.",
      ],
    },
    blocks: [
      {
        eyebrow: "Flags",
        title: "A red mark that other customers can't see",
        body: "Flag a number from the table or from the record itself. One more click removes the flag.",
        points: [
          "Shown on Leads, on Purchased Leads and on the record",
          "Other customers can't see your flags",
          "A flag covers one record, so if another record has the same number, flag it there too",
          "Stays on if the same record is imported again and the number's digits haven't changed",
        ],
        visual: { kind: "crop", name: "contacts" },
      },
      {
        eyebrow: "Feedback",
        title: "Tell us what happened on the call",
        body: "Pick one of five answers. You can add a comment, and Other needs one.",
        points: [
          "Number not working, Wrong number, Wrong details, Connected or Other",
          "Choose the number you mean, or the whole record",
          "Add a comment of up to 1,000 characters",
          "Report a number as not working, and it is flagged for you as well",
          "See whether each report is open or resolved, along with any reply",
        ],
        visual: { kind: "crop", name: "feedback" },
      },
    ],
    highlights: [
      {
        icon: SpotInbox,
        title: "Read by our team",
        body: "Feedback goes to the people who manage the data. They see your name and email with it.",
      },
      {
        icon: SpotPrivacy,
        title: "Hidden from other customers",
        body: "Other customers can't see your flags or your feedback. Our team can see both.",
      },
      {
        icon: SpotTrend,
        title: "Patterns we can spot",
        body: "Our team can see which numbers have been flagged by the most accounts.",
      },
    ],
    faqs: [
      {
        q: "Does a flag change the record?",
        a: "No, only how the number looks to you. It doesn't remove or replace the number, change any scores or return any credits.",
      },
      {
        q: "Are flagged numbers left out of exports?",
        a: "No. They are included, and the file doesn't show which ones you flagged.",
      },
      {
        q: "Will I be told when the team replies?",
        a: "Not at the moment. Open the record again to check for a reply.",
      },
      {
        q: "Will a wrong detail be corrected?",
        a: "Your report goes to the data team, who review it by hand. Marking a report as resolved doesn't change the record, and we can't promise a correction or a reply time.",
      },
    ],
    related: ["unlock-contacts", "lead-search", "exports"],
    seoTitle: "Flag wrong numbers and send feedback",
    seoDescription:
      "Flag numbers that don't work so you don't call them again, tell the data team how calls went, and find any reply on the same record.",
  },
  {
    slug: "exports",
    name: "Excel and CSV exports",
    inText: "Excel and CSV exports",
    short: "Download the records you choose, with nothing masked.",
    icon: SpotSheet,
    tone: "gold",
    headline: { text: "Take your list", emph: "with you." },
    intro:
      "Tick the records you want and download them as Excel or CSV. The file includes only records you have unlocked, so nothing in it is masked.",
    hero: { kind: "screen", name: "select" },
    whatIs: {
      title: "How do exports work?",
      body: [
        "Select individual rows or the whole page, then choose CSV or Excel. If some records are still locked, the download unlocks them at the current price. Records you already have are free.",
        "Each export can include up to 50 records, which is the most one page can show.",
      ],
    },
    blocks: [
      {
        eyebrow: "Cost",
        title: "Check the cost before you download",
        body: "If any records are still locked, you first see how many credits the download will use. If you have already unlocked them all, the download starts straight away.",
        points: [
          "How many records you selected, and how many are already yours",
          "The cost per record and the credits this download will use",
          "Your balance now, and after the download",
          "A choice to download only what your credits cover",
        ],
        visual: { kind: "crop", name: "exportDialog" },
      },
      {
        eyebrow: "The file",
        title: "The same 20 columns every time",
        body: "The layout never changes, so it is easy to sort, combine or import into another tool.",
        points: [
          "Company, contact name (as Owner), city, state and industry",
          "Up to three phone numbers and one email",
          "The website, all four scores and the recommendation",
          "Companies listed from A to Z",
          "In Excel, a header row that stays in view and has filter buttons",
        ],
        visual: { kind: "export-sheet" },
      },
    ],
    highlights: [
      {
        icon: SpotUnlock,
        title: "Nothing masked",
        body: "Locked records are never added to the file with hidden values. They are either unlocked or left out.",
      },
      {
        icon: SpotInbox,
        title: "Free the next time",
        body: "Download the same record again from Leads or Purchased Leads, and you won't be charged for it.",
      },
      {
        icon: SpotWorkflow,
        title: "Ready for your CRM",
        body: "Business Data doesn't connect to other tools directly. Export a file, then import it into your CRM.",
      },
    ],
    faqs: [
      {
        q: "How many records can I export at once?",
        a: "Up to 50, all from the same page. For more, go to the next page and export again. Your selection clears when you change the page, search, filters or sorting.",
      },
      {
        q: "What isn't in the file?",
        a: "The street address, PIN code and country, any phone numbers after the third, any emails after the first, and your feedback. Once a record is unlocked, you can open it to see all its phone numbers and emails, and its address if we have one.",
      },
      {
        q: "What if a download fails after my credits are used?",
        a: "The records stay unlocked, so you can download them again for free.",
      },
      {
        q: "What if a record I paid for isn't in the file?",
        a: "This can happen when you download after a search, because the file is made with a stricter match on your search words. The record stays unlocked. Open Purchased Leads, leave its search box empty, and download it there for free.",
      },
      {
        q: "Is there an API or a CRM integration?",
        a: "Not at the moment. Excel and CSV files are the way to move records into other tools.",
      },
    ],
    related: ["unlock-contacts", "lead-search", "dashboard-analytics"],
    seoTitle: "Export leads to Excel or CSV",
    seoDescription:
      "Download up to 50 records at a time as Excel or CSV, with nothing masked. See the cost first, and download records you have already unlocked for free.",
  },
  {
    slug: "dashboard-analytics",
    name: "Dashboard and analytics",
    inText: "the dashboard and analytics",
    short: "Follow your credits, and see what the database holds.",
    icon: SpotChart,
    tone: "mist",
    headline: { text: "See where", emph: "your credits go." },
    intro:
      "Your dashboard shows your balance, your unlocks and how you use your credits. Analytics shows what the whole database is made up of.",
    hero: { kind: "screen", name: "dashboard" },
    whatIs: {
      title: "What can you see?",
      body: [
        "Credit Usage and Billing History cover your own account. So does your dashboard, except for its Market snapshot section. Market snapshot and Analytics cover the whole database, so they help you plan which industries, places or scores to search next.",
      ],
    },
    blocks: [
      {
        eyebrow: "Your dashboard",
        title: "Your account at a glance",
        body: "See what you have and how you have been using it.",
        points: [
          "Your balance, credits used, and records viewed and unlocked",
          "New unlocks by day, and credits by type, over 7, 30 or 90 days",
          "Your eight latest account events",
          "The current price per view and per download",
        ],
        visual: { kind: "crop", name: "creditFlow" },
      },
      {
        eyebrow: "Credit Usage",
        title: "See each change to your balance",
        body: "Credit Usage lists what was added or spent, with your balance after each change. Billing History lists your recharges.",
        points: [
          "The date, type, record count and credits for each change",
          "A filter for the type of change",
          "The amount, credits, status and Razorpay reference for each recharge",
        ],
        visual: { kind: "crop", name: "creditChanges" },
      },
      {
        eyebrow: "Analytics",
        title: "Get to know the database",
        body: "See what is in the database before you decide where to search.",
        points: [
          "Average scores, and how widely each score varies",
          "Companies by recommendation",
          "The top industries, states and cities",
          "The mix of company types",
        ],
        visual: { kind: "crop", name: "companyMix" },
      },
    ],
    highlights: [
      {
        icon: SpotLedger,
        title: "Two separate histories",
        body: "Credit Usage shows credits added and spent. Billing History shows payments.",
      },
      {
        icon: SpotRupee,
        title: "Today's prices",
        body: "Your dashboard shows the current cost per record and how many credits ₹1 buys.",
      },
      {
        icon: SpotChart,
        title: "One score or all four",
        body: "In Analytics, view the spread of one score or compare all four.",
      },
    ],
    faqs: [
      {
        q: "Does Analytics show my sales results?",
        a: "No. It shows what is in the database. Business Data doesn't track your calls, deals or revenue.",
      },
      {
        q: "How up to date are the figures?",
        a: "They may be a few minutes behind. They aren't a live feed.",
      },
      {
        q: "What counts as a record viewed?",
        a: "A record you unlocked by viewing it. Opening it again isn't counted.",
      },
      {
        q: "Can I download my credit history?",
        a: "Not at the moment. You can see it in the app and filter it by type.",
      },
    ],
    related: ["lead-scores", "exports", "unlock-contacts"],
    seoTitle: "Credit dashboard and database analytics",
    seoDescription:
      "Follow your credit balance, unlocks and recharges, and use Analytics to explore the database by score, industry, place and company type.",
  },
];

export function featureBySlug(slug: string): Feature | undefined {
  return features.find((f) => f.slug === slug);
}
