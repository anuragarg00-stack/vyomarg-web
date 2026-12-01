import { Info, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";

import { ContactForm } from "@/components/forms/ContactForm";
import { SpotBuildings, SpotFlag, SpotMail, SpotQuestion, SpotReceipt, SpotTile } from "@/components/illustrations/spots";
import { Emph } from "@/components/motion/Doodles";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { ArrowLink } from "@/components/sections/primitives";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Ask about Vyomarg, get help with a payment, or ask us to correct or remove your business details.",
  path: "/contact",
});

// CONTACT_WEBHOOK_URL decides whether the form shows, so it's read on each request and not during the build.
export const dynamic = "force-dynamic";

const HELP = [
  {
    icon: SpotBuildings,
    title: "Your business in our records",
    body: "To have details corrected or removed, tell us the company name and which details you mean. You don't need an account.",
  },
  {
    icon: SpotReceipt,
    title: "A payment problem",
    body: "Send us the date, the amount and the Razorpay reference from Billing History. Please don't include card details.",
  },
  {
    icon: SpotFlag,
    title: "A wrong detail on a record",
    body: "If you have unlocked the record, send feedback from the record itself, so we know exactly which one you mean.",
    link: { href: "/features/call-feedback", label: "How feedback works" },
  },
  {
    icon: SpotQuestion,
    title: "A question about Vyomarg",
    body: "You may find the answer in our FAQ.",
    link: { href: "/faq", label: "Read the FAQ" },
  },
];

export default function ContactPage() {
  const showForm = Boolean(process.env.CONTACT_WEBHOOK_URL) || process.env.NODE_ENV === "development";
  const { email, phone, whatsapp, address } = siteConfig.contact;
  const details = [
    email && { icon: Mail, label: "Email", text: email, href: `mailto:${email}` },
    phone && { icon: Phone, label: "Phone", text: phone, href: `tel:${phone.replace(/\s+/g, "")}` },
    whatsapp && { icon: MessageCircle, label: "WhatsApp", text: "Message us", href: `https://wa.me/${whatsapp}` },
    address && { icon: MapPin, label: "Address", text: address, href: undefined },
  ].filter((d) => !!d);
  const canReachUs = showForm || details.length > 0;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        eyebrowIcon={SpotMail}
        title={
          <>
            Talk <Emph>to us</Emph>
          </>
        }
        lead={
          canReachUs
            ? "Ask a question, report a problem, or ask us about your details in our records."
            : "We are still setting up our contact details. Until then, you may find your answer in the FAQ."
        }
        primary={null}
        secondary={canReachUs ? undefined : { label: "Read the FAQ", href: "/faq" }}
      />

      <section aria-label="Contact and help" className="bg-background pb-24 sm:pb-32">
        <div className="container-site grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="grid content-start gap-6">
            {details.length > 0 && (
              <ul className="grid gap-3 sm:grid-cols-2">
                {details.map(({ icon: Icon, label, text, href }) => (
                  <li key={label} className="flex gap-4 rounded-3xl border border-ice-200 bg-white p-5">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-ice-100 text-royal-700">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm text-prussian-600">{label}</span>
                      {href ? (
                        <a
                          href={href}
                          className="rounded-sm font-semibold break-words text-royal-700 underline underline-offset-4 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60"
                        >
                          {text}
                        </a>
                      ) : (
                        <span className="font-semibold text-prussian-950">{text}</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            {showForm && (
              <Reveal>
                <ContactForm />
              </Reveal>
            )}
            {!canReachUs && (
              <div className="flex gap-4 rounded-3xl border border-peach-200 bg-peach-50 p-6 sm:p-8">
                <Info className="mt-0.5 size-6 shrink-0 text-peach-800" aria-hidden />
                <div>
                  <h2 className="font-display text-display-4 font-bold text-prussian-950">Contact details are coming soon</h2>
                  <p className="mt-2 leading-relaxed text-prussian-700">
                    We can&apos;t receive messages through this page yet. Please check back later.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div>
            <h2 className="font-display text-display-3 font-bold text-prussian-950">What to tell us</h2>
            <ul className="mt-6 grid gap-7">
              {HELP.map((h) => (
                <li key={h.title} className="flex gap-4">
                  <SpotTile icon={h.icon} size="md" tone="ice" />
                  <div>
                    <h3 className="font-semibold text-prussian-950">{h.title}</h3>
                    <p className="mt-1 text-[0.9375rem] leading-relaxed text-prussian-600">{h.body}</p>
                    {h.link && (
                      <ArrowLink href={h.link.href} className="mt-2.5">
                        {h.link.label}
                      </ArrowLink>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
