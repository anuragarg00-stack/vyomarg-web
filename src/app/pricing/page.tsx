import type { Metadata } from "next";

import { CreditCalculator } from "@/components/demo/CreditCalculator";
import { SpotLedger, SpotPerson, SpotRupee, SpotTile, SpotTrend } from "@/components/illustrations/spots";
import { Emph, Swoosh } from "@/components/motion/Doodles";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Phone } from "@/components/product/AppWindow";
import { CtaBand } from "@/components/sections/CtaBand";
import { DarkHero } from "@/components/sections/DarkHero";
import { FaqList } from "@/components/sections/FaqList";
import { ArrowLink, CheckList, SampleNote, SectionHeading, Stage } from "@/components/sections/primitives";
import { pricingFaqs } from "@/lib/content/faq";
import { screens } from "@/lib/content/screens";
import { pageMetadata } from "@/lib/seo";
import { pricing, recordPriceText } from "@/lib/site";
import { cn, credits, formatINR, formatNumber } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Pricing",
  description: `Search, filters and scores are free. Unlock a record for ${recordPriceText()} at the current price, with no subscription. Work out what your list would cost.`,
  path: "/pricing",
});

const ACTIONS: { action: string; cost: string }[] = [
  { action: "Create an account", cost: "Free" },
  { action: "Search, filter and sort records", cost: "Free" },
  { action: "Open a record and see its scores", cost: "Free" },
  { action: "Use the dashboard and analytics", cost: "Free" },
  { action: "Unlock a new record's contact details", cost: credits(pricing.creditsPerView) },
  { action: "Download a new record", cost: credits(pricing.creditsPerDownload) },
  { action: "Open or download a record you have already unlocked", cost: "Free" },
  { action: "Flag a number or send feedback on a record you have unlocked", cost: "Free" },
];

const GOOD_TO_KNOW = [
  {
    icon: SpotRupee,
    tone: "gold",
    title: "You pay per record",
    body: "The price is the same however many phone numbers a record has, even if it has none. Before you unlock it, check how many are on file and look at the masked numbers, because a placeholder such as “N/A” can count as one.",
  },
  {
    icon: SpotTrend,
    tone: "blush",
    title: "Prices can change",
    body: "A price change doesn't alter your balance, but the same credits may unlock more or fewer records. You always see the cost before you pay.",
  },
  {
    icon: SpotPerson,
    tone: "mist",
    title: "Each account is separate",
    body: "Credits and unlocked records belong to one account. If two accounts unlock the same record, both pay for it.",
  },
] as const;

export default function PricingPage() {
  return (
    <>
      <DarkHero
        eyebrow="Pricing"
        eyebrowIcon={SpotLedger}
        title={
          <>
            Search for free. <br className="hidden sm:block" />
            <Emph tone="dark" underline={false}>
              Pay <Swoosh>to unlock.</Swoosh>
            </Emph>
          </>
        }
        lead={`Unlocking a new record costs ${recordPriceText()}, and ₹1 buys ${credits(pricing.creditsPerInr)} at the current price. There is no subscription, and credits don't expire.`}
        secondary={{ label: "What's free", href: "#costs" }}
      >
        <h2 className="sr-only">Work out your cost</h2>
        <CreditCalculator />
      </DarkHero>

      <section id="costs" aria-labelledby="costs-heading" className="section-y bg-background">
        <div className="container-site">
          <SectionHeading
            id="costs-heading"
            eyebrow="What it costs"
            note="most of it is free"
            title={
              <>
                What&apos;s free, and <Emph>what isn&apos;t</Emph>
              </>
            }
          />
          <Reveal className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-[2rem] border border-mist-200 bg-white sm:mt-14">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">What each action costs, at current prices</caption>
              <thead className="sr-only">
                <tr>
                  <th scope="col">Action</th>
                  <th scope="col">Cost</th>
                </tr>
              </thead>
              <tbody>
                {ACTIONS.map(({ action, cost }) => {
                  const free = cost === "Free";
                  return (
                    <tr key={action} className={cn("border-b border-mist-200 last:border-0", !free && "bg-gold-50")}>
                      <th scope="row" className="py-4 pr-4 pl-5 text-base font-medium text-night-900 sm:py-5 sm:pl-8 sm:text-[1.0625rem]">
                        {action}
                      </th>
                      <td className="py-4 pr-5 text-right sm:py-5 sm:pr-8">
                        <span
                          className={cn(
                            "inline-block rounded-full px-3.5 py-1 text-sm font-semibold whitespace-nowrap",
                            free ? "bg-success-50 text-success-600" : "bg-gold-400 text-night-950",
                          )}
                        >
                          {cost}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </Reveal>
          <p className="mx-auto mt-5 max-w-4xl text-sm leading-relaxed text-night-600">
            These are the current prices. A record counts as new until you unlock it, and once unlocked it&apos;s free to
            open or download for as long as it stays in our database.
          </p>
        </div>
      </section>

      <section aria-labelledby="credits-heading" className="section-y overflow-x-clip bg-white">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              id="credits-heading"
              align="left"
              eyebrow="Adding credits"
              title={
                <>
                  Add as much <Emph>as you need</Emph>
                </>
              }
              lead="Choose an amount, and you'll see how many credits it buys before you pay through Razorpay."
            />
            <CheckList
              className="mt-8"
              items={[
                `Any amount from ${formatINR(pricing.minRechargeInr)} to ${formatINR(pricing.maxRechargeInr)}, in Indian rupees`,
                "The same rate for every amount",
                "One-time payments, so nothing renews",
                "Whole credits only, rounded down",
              ]}
            />
            <h3 className="mt-9 font-semibold text-night-950">The shortcuts in the app</h3>
            <ul className="mt-3 grid max-w-md grid-cols-3 gap-2">
              {pricing.quickAmounts.map((amount) => (
                <li key={amount} className="rounded-2xl border border-mist-200 bg-mist-50 px-3 py-2.5 sm:px-4">
                  <span className="block font-semibold text-night-950">{formatINR(amount)}</span>
                  <span className="block text-[0.8125rem] text-night-600">
                    {formatNumber(Math.floor(amount * pricing.creditsPerInr))} credits
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <Reveal delay={0.1} className="min-w-0">
            <Stage tone="gold">
              <Phone screen={screens.phoneRecharge} />
            </Stage>
            <SampleNote className="mt-4" />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="know-heading" className="section-y bg-background">
        <div className="container-site">
          <SectionHeading
            id="know-heading"
            note="before you pay"
            title={
              <>
                Good to <Emph>know first</Emph>
              </>
            }
          />
          <Stagger className="mt-12 grid gap-4 sm:mt-14 md:grid-cols-3">
            {GOOD_TO_KNOW.map((g) => (
              <StaggerItem key={g.title}>
                <div className="h-full rounded-3xl border border-mist-200 bg-white p-7">
                  <SpotTile icon={g.icon} size="lg" tone={g.tone} />
                  <h3 className="mt-5 font-display text-display-4 font-bold text-night-950">{g.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-night-600">{g.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="section-y bg-white">
        <div className="container-site grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading id="faq-heading" align="left" title="Questions about pricing" />
            <ArrowLink href="/refunds" className="mt-6">
              Refunds and cancellations
            </ArrowLink>
          </div>
          <FaqList items={pricingFaqs} />
        </div>
      </section>

      <CtaBand secondary={{ label: "See how it works", href: "/product" }} />
    </>
  );
}
