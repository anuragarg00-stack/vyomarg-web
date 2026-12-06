import { Minus } from "lucide-react";
import type { Metadata } from "next";

import {
  SpotAuditLog,
  SpotBrowser,
  SpotKey,
  SpotLaptop,
  SpotLock,
  SpotMail,
  SpotMask,
  SpotRupee,
  SpotShield,
  SpotTile,
  SpotVault,
  type SpotIcon,
  type SpotTone,
} from "@/components/illustrations/spots";
import { Emph, Swoosh } from "@/components/motion/Doodles";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqList } from "@/components/sections/FaqList";
import { PageHero } from "@/components/sections/PageHero";
import { ArrowLink, CheckList, SectionHeading } from "@/components/sections/primitives";
import { TileFan } from "@/components/sections/TileFan";
import { securityFaqs } from "@/lib/content/faq";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Security",
  description:
    "How Business Data handles passwords, sign-ins, locked contact details and payments, and what it doesn't offer yet.",
  path: "/security",
});

/*
 * Each of these was checked in the backend's code. Timings are its defaults, so
 * the copy says "normally". Read "What the product doesn't do" in the README
 * before adding to this page.
 */
const PROTECTIONS: { icon: SpotIcon; tone: SpotTone; title: string; body: string }[] = [
  {
    icon: SpotKey,
    tone: "mist",
    title: "Passwords",
    body: "We never store your actual password, only a scrambled version of it (a bcrypt hash). In the app, passwords need 8 to 128 characters, with at least one letter and one number.",
  },
  {
    icon: SpotMail,
    tone: "gold",
    title: "Password links",
    body: "Each emailed link works once. A link to set your password normally lasts 48 hours, and a reset link lasts 30 minutes. Asking for a new link cancels the old one.",
  },
  {
    icon: SpotLaptop,
    tone: "blush",
    title: "Staying signed in",
    body: "You normally stay signed in for up to 7 days after you last use the app. If an old copy of your sign-in is used later, all your devices are signed out, normally within 15 minutes.",
  },
  {
    icon: SpotMask,
    tone: "mist",
    title: "Locked records",
    body: "Our server masks phone numbers, contact names and street addresses before it sends a locked record. Masking is partial: some letters and digits, and often a website or email domain, stay visible.",
  },
  {
    icon: SpotRupee,
    tone: "gold",
    title: "Payments",
    body: "You enter payment details in Razorpay's checkout, so our app never handles your full card number or CVV. We add credits only after our server checks that the payment confirmation came from Razorpay.",
  },
  {
    icon: SpotVault,
    tone: "blush",
    title: "Admin tools",
    body: "Our server checks for the admin role before it allows admin actions, and new sign-ups get a standard account. Payment secrets and the email password saved in admin settings are encrypted.",
  },
  {
    icon: SpotAuditLog,
    tone: "mist",
    title: "Activity records",
    body: "We record sign-ins, list imports, downloads and many admin changes, with the time of each. These records don't cover everything.",
  },
  {
    icon: SpotBrowser,
    tone: "gold",
    title: "In your browser",
    body: "Other websites can't show the app or our API inside their own pages. Only the web addresses we list can use our API from a browser.",
  },
];

const NOT_YET = [
  "Two-step sign-in or single sign-on",
  "Signing out every device at once. After a password change, another device can stay signed in for up to 15 minutes by default",
  "A list of the devices you are signed in on",
  "Team accounts, or a choice of what each person can see",
  "Deleting your account or changing your email address yourself",
];

const YOUR_PART = [
  "Use a long password that you don't use anywhere else.",
  "Sign out when you finish on a shared computer.",
  "Store downloaded files somewhere safe, because nothing in them is masked.",
];

export default function SecurityPage() {
  return (
    <>
      <PageHero
        layout="split"
        eyebrow="Security"
        eyebrowIcon={SpotShield}
        title={
          <>
            How we protect <Emph>your account</Emph>
          </>
        }
        lead="Here is what happens to your password, payments and locked contact details, and what we don't offer yet."
        primary={{ label: "Start free", href: "/signup" }}
        secondary={{ label: "What we don't offer", href: "#not-yet" }}
        visual={<TileFan tiles={[{ icon: SpotKey, tone: "gold" }, { icon: SpotShield, tone: "white" }, { icon: SpotLock, tone: "blush" }]} />}
      />

      <section aria-labelledby="protect-heading" className="section-y bg-background">
        <div className="container-site">
          <SectionHeading
            id="protect-heading"
            eyebrow="What we do"
            title={
              <>
                Behind <Emph>the sign-in</Emph>
              </>
            }
          />
          <Stagger className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
            {PROTECTIONS.map((p) => (
              <StaggerItem key={p.title}>
                <div className="h-full rounded-3xl border border-mist-200 bg-white p-6">
                  <SpotTile icon={p.icon} size="lg" tone={p.tone} />
                  <h3 className="mt-5 font-display text-xl font-bold text-night-950">{p.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-night-600">{p.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="not-yet" aria-labelledby="not-yet-heading" className="section-y bg-mist-100">
        <div className="container-site">
          <SectionHeading
            id="not-yet-heading"
            note="so you can decide"
            title={
              <>
                What we don&apos;t{" "}
                <Emph underline={false}>
                  offer <Swoosh>yet</Swoosh>
                </Emph>
              </>
            }
          />
          <div className="mt-12 grid gap-4 sm:mt-14 lg:grid-cols-2">
            <Reveal className="rounded-[2rem] border border-blush-200 bg-blush-50 p-7 sm:p-10">
              <h3 className="font-display text-display-4 font-bold text-night-950">Not available today</h3>
              <ul className="mt-6 grid gap-4">
                {NOT_YET.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[0.9875rem] leading-relaxed text-night-800">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-blush-200 text-blush-900">
                      <Minus className="size-3.5" strokeWidth={3} aria-hidden />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-blush-200 pt-5 text-[0.9375rem] leading-relaxed text-night-700">
                We don&apos;t claim any security certification.
              </p>
            </Reveal>
            <div className="grid gap-4">
              <Reveal delay={0.08} className="rounded-[2rem] border border-mist-200 bg-white p-7 sm:p-10">
                <h3 className="font-display text-display-4 font-bold text-night-950">What you can do</h3>
                <CheckList items={YOUR_PART} className="mt-6" />
              </Reveal>
              <Reveal delay={0.12} className="rounded-[2rem] border border-mist-200 bg-white p-7 sm:p-10">
                <h3 className="font-display text-display-4 font-bold text-night-950">Who can see your activity?</h3>
                <p className="mt-3 leading-relaxed text-night-700">
                  Some things you do in the app can be seen by other customers, and some by our team. Our privacy policy
                  explains what each can see.
                </p>
                <div className="mt-5 flex flex-wrap gap-x-7 gap-y-3">
                  <ArrowLink href="/privacy">Privacy policy</ArrowLink>
                  <ArrowLink href="/contact">Report a security problem</ArrowLink>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="section-y bg-white">
        <div className="container-site grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading id="faq-heading" align="left" title="Questions about your account" />
          <FaqList items={securityFaqs} />
        </div>
      </section>

      <CtaBand secondary={{ label: "About the data", href: "/data" }} />
    </>
  );
}
