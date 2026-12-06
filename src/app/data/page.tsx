import { ArrowRight, Check, Minus } from "lucide-react";
import type { Metadata } from "next";

import {
  SpotCompass,
  SpotDatabase,
  SpotGauge,
  SpotMerge,
  SpotPin,
  SpotSheet,
  SpotTile,
  SpotTrend,
  SpotWand,
  type SpotIcon,
} from "@/components/illustrations/spots";
import { Emph, Swoosh } from "@/components/motion/Doodles";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqList } from "@/components/sections/FaqList";
import { PageHero } from "@/components/sections/PageHero";
import { ArrowLink, SectionHeading } from "@/components/sections/primitives";
import { RecordSection } from "@/components/sections/RecordSection";
import { TileFan } from "@/components/sections/TileFan";
import { dataFaqs } from "@/lib/content/faq";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About the data",
  description:
    "Where Business Data's company records come from, what happens to a list when we import it, which checks we run, and what nobody has checked.",
  path: "/data",
});

const STEPS: { icon: SpotIcon; title: string; body: string }[] = [
  {
    icon: SpotSheet,
    title: "Our team imports a list",
    body: "Records come from company lists in Excel or CSV files. Customers can't import them, and a list needs only company names.",
  },
  {
    icon: SpotWand,
    title: "Some lists are tidied",
    body: "Our clean-up tool puts columns and common details into one format. Lists imported directly skip this step.",
  },
  {
    icon: SpotMerge,
    title: "Repeats are matched",
    body: "Rows in a file with the same company name, city, contact name and email load once. If we already have that record, it is updated.",
  },
  {
    icon: SpotGauge,
    title: "Scores are added",
    body: "Fixed rules, not AI, work out the scores. If a list imported directly has its own scores, they can be kept.",
  },
];

/** Checked against the product's own clean-up code (format_correction/cleaning.py). */
const TIDIED = [
  { what: "Phone number", before: "98765 43210", after: "+919876543210" },
  { what: "Email", before: "Hi@Example.COM", after: "hi@example.com" },
  { what: "Website", before: "example.com", after: "https://example.com" },
  { what: "State", before: "GJ", after: "Gujarat" },
  { what: "Not given", before: "N/A", after: "Left blank" },
];

const CHECKED = [
  "Emails look like email addresses",
  "Phone numbers have 10 to 13 digits",
  "Web addresses look like web addresses",
  "PIN codes have six digits",
];

const NOT_CHECKED = [
  "Whether a phone number rings or an email arrives",
  "Whether the contact still works there",
  "Whether the company is still open, or its address is current",
  "Whether the company really has no website",
  "Whether someone has agreed to be contacted",
];

const LABELS: { icon: SpotIcon; title: string; body: string }[] = [
  {
    icon: SpotDatabase,
    title: "Source Sheet",
    body: "The name given to the list a record came from. It doesn't prove where the details first came from.",
  },
  {
    icon: SpotTrend,
    title: "Last Updated",
    body: "Usually the date we last imported this record or changed its main details. New contact details don't always change it. It isn't the date someone checked the company.",
  },
  {
    icon: SpotCompass,
    title: "Company type",
    body: "It comes from the list, or is worked out from words in the company's name. If neither gives one of our seven types, it says Proprietorship. It can be wrong.",
  },
  {
    icon: SpotPin,
    title: "Place and industry",
    body: "We use the list's own text, apart from tidying. Spellings can differ, so a filter can miss some matches.",
  },
];

export default function DataPage() {
  return (
    <>
      <PageHero
        tone="gold"
        layout="split"
        eyebrow="About the data"
        eyebrowIcon={SpotDatabase}
        title={
          <>
            What we know, and <Emph>what we don&apos;t</Emph>
          </>
        }
        lead="Our records come from company lists that our team imports. This page explains what we do to those lists, and what nobody has checked."
        secondary={{ label: "What we check", href: "#checks" }}
        visual={<TileFan tiles={[{ icon: SpotSheet, tone: "mist" }, { icon: SpotDatabase, tone: "gold" }, { icon: SpotWand, tone: "blush" }]} />}
      />

      <RecordSection className="bg-background" />

      <section aria-labelledby="import-heading" className="section-y bg-white">
        <div className="container-site">
          <SectionHeading
            id="import-heading"
            eyebrow="How we import"
            note="no live feed"
            title={
              <>
                How a list <Emph>becomes records</Emph>
              </>
            }
            lead="Records change when our team imports a list. There is no fixed schedule."
          />
          <Stagger className="mt-12 sm:mt-14">
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((s, i) => (
                <li key={s.title}>
                  <StaggerItem className="h-full rounded-3xl border border-mist-200 bg-background p-6 sm:p-7">
                    <div className="flex items-center justify-between">
                      <SpotTile icon={s.icon} size="lg" tone="gold" />
                      <span aria-hidden className="font-display text-display-3 font-bold text-mist-500">
                        {i + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-night-950">{s.title}</h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-night-600">{s.body}</p>
                  </StaggerItem>
                </li>
              ))}
            </ol>
          </Stagger>

          <div className="mt-16 grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <h3 className="font-display text-display-3 font-bold text-night-950">What tidying looks like</h3>
              <p className="mt-4 text-lead text-night-600">
                These are real results from our clean-up tool, using made-up details. It follows fixed rules, so it can
                guess wrong.
              </p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-night-600">
                If a cell has several phone numbers or emails, the tool normally keeps only the first. But phone numbers
                that aren&apos;t separated by a comma, semicolon, slash or | can be joined into one wrong number.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="min-w-0 overflow-hidden rounded-3xl border border-mist-200 bg-background">
              <table className="w-full border-collapse text-left text-sm sm:text-base">
                <caption className="sr-only">Examples of values before and after clean-up</caption>
                <thead>
                  <tr className="border-b border-mist-200 text-sm text-night-600">
                    <th scope="col" className="hidden py-3.5 pl-7 font-medium sm:table-cell">
                      Detail
                    </th>
                    <th scope="col" className="py-3.5 pl-5 font-medium sm:pl-4">
                      In the list
                    </th>
                    <th scope="col" className="py-3.5 pr-5 pl-3 font-medium sm:pr-7">
                      After clean-up
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {TIDIED.map((t) => (
                    <tr key={t.what} className="border-b border-mist-200 last:border-0">
                      <th scope="row" className="hidden py-4 pl-7 font-medium text-night-950 sm:table-cell">
                        {t.what}
                      </th>
                      <td className="py-4 pl-5 break-all text-night-600 sm:pl-4">{t.before}</td>
                      <td className="py-4 pr-5 pl-3 sm:pr-7">
                        <span className="flex items-center gap-2.5 font-semibold text-brand-700">
                          <ArrowRight className="size-4 shrink-0 text-gold-600" aria-hidden />
                          <span className="break-all">{t.after}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="checks" aria-labelledby="checks-heading" className="section-y bg-mist-100">
        <div className="container-site">
          <SectionHeading
            id="checks-heading"
            eyebrow="Checks"
            note="format only"
            title={
              <>
                A tidy number{" "}
                <Emph underline={false}>
                  can still <Swoosh>be wrong</Swoosh>
                </Emph>
              </>
            }
            lead="Our clean-up tool checks how details look, not whether they work."
          />
          <div className="mt-12 grid gap-4 sm:mt-14 lg:grid-cols-2">
            <Reveal className="rounded-[2rem] border border-mist-200 bg-white p-7 sm:p-10">
              <h3 className="font-display text-display-4 font-bold text-night-950">
                What the <span className="whitespace-nowrap">clean-up</span> tool checks
              </h3>
              <ul className="mt-6 grid gap-4">
                {CHECKED.map((item) => (
                  <Item key={item} yes>
                    {item}
                  </Item>
                ))}
              </ul>
              <p className="mt-6 border-t border-mist-200 pt-5 text-[0.9375rem] leading-relaxed text-night-600">
                Our team sees the results before importing the list. Lists imported directly don&apos;t get these checks.
                On those lists, a placeholder such as “N/A” can count as a phone number or contact name.
              </p>
            </Reveal>
            <Reveal delay={0.08} className="rounded-[2rem] border border-blush-200 bg-blush-50 p-7 sm:p-10">
              <h3 className="font-display text-display-4 font-bold text-night-950">What nobody checks</h3>
              <ul className="mt-6 grid gap-4">
                {NOT_CHECKED.map((item) => (
                  <Item key={item}>{item}</Item>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="labels-heading" className="section-y bg-background">
        <div className="container-site">
          <SectionHeading id="labels-heading" title="How to read a record" lead="What these details mean, and what they don't." />
          <Stagger className="mt-12 grid gap-4 sm:grid-cols-2">
            {LABELS.map((l) => (
              <StaggerItem key={l.title}>
                <div className="flex h-full gap-5 rounded-3xl border border-mist-200 bg-white p-6 sm:p-7">
                  <SpotTile icon={l.icon} size="lg" tone="mist" />
                  <div>
                    <h3 className="font-display text-xl font-bold text-night-950">{l.title}</h3>
                    <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-night-600">{l.body}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <Reveal className="rounded-3xl border border-gold-200 bg-gold-50 p-7 sm:p-9">
              <h3 className="font-display text-display-4 font-bold text-night-950">Found something wrong?</h3>
              <p className="mt-3 leading-relaxed text-night-700">
                Once you have unlocked a record, you can flag a number or send us feedback. Our data team reviews feedback
                by hand. Marking it as resolved doesn&apos;t change the record, and we can&apos;t promise a correction.
              </p>
              <ArrowLink href="/features/call-feedback" className="mt-5">
                How flags and feedback work
              </ArrowLink>
            </Reveal>
            <Reveal delay={0.08} className="rounded-3xl border border-gold-200 bg-gold-50 p-7 sm:p-9">
              <h3 className="font-display text-display-4 font-bold text-night-950">Is your business in our records?</h3>
              <p className="mt-3 leading-relaxed text-night-700">
                You don&apos;t need an account to ask us to correct or remove your details. Tell us the company name, and
                which details you mean.
              </p>
              <ArrowLink href="/contact" className="mt-5">
                Contact us
              </ArrowLink>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="section-y bg-white">
        <div className="container-site grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading id="faq-heading" align="left" title="Questions about the data" />
          <FaqList items={dataFaqs} />
        </div>
      </section>

      <CtaBand
        title="See the records for yourself"
        lead="Create a free account and search for your city or industry. You can open any record before you pay for anything."
      />
    </>
  );
}

function Item({ yes = false, children }: { yes?: boolean; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-[0.9875rem] leading-relaxed text-night-800">
      <span
        className={
          yes
            ? "mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-500 text-white"
            : "mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-blush-200 text-blush-900"
        }
      >
        {yes ? (
          <Check className="size-3.5" strokeWidth={3} aria-hidden />
        ) : (
          <Minus className="size-3.5" strokeWidth={3} aria-hidden />
        )}
      </span>
      {children}
    </li>
  );
}
