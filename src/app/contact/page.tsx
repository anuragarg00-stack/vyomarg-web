import { Clock, Info, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";

import { ContactForm } from "@/components/forms/ContactForm";
import { SpotCalendar, SpotMail, SpotQuestion, SpotSearch, SpotTile } from "@/components/illustrations/spots";
import { Emph } from "@/components/motion/Doodles";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { ArrowLink } from "@/components/sections/primitives";
import { formsWork } from "@/lib/forms";
import { pageMetadata } from "@/lib/seo";
import { bookingUrlFor, siteConfig, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
<<<<<<< HEAD
  title: "Contact us",
  description:
    "Send us a message about your marketing, sales, website, app or AI project, or book a call or a Free Growth Audit at a time that suits you.",
=======
  title: "Contact",
  description: "Ask about Business Data, get help with a payment, or ask us to correct or remove your business details.",
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
  path: "/contact",
});

// CONTACT_WEBHOOK_URL decides whether the form shows, so it's read on each request and not during the build.
export const dynamic = "force-dynamic";

/** The call route, worded for what /book can offer: a calendar, or a request form. */
const CALL_ROUTE = {
  icon: SpotCalendar,
  title: "Want to talk it through?",
  link: { href: "/book", label: "Book a call" },
};

const ROUTES = [
  {
    icon: SpotSearch,
    title: "Not sure where to start?",
    body: "The Free Growth Audit looks at how you win customers today and suggests a first step.",
    link: { href: "/growth-audit", label: "About the audit" },
  },
  {
    icon: SpotQuestion,
<<<<<<< HEAD
    title: "Have a quick question?",
    body: "You may find the answer in our FAQ, from pricing to time zones and contracts.",
=======
    title: "A question about Business Data",
    body: "You may find the answer in our FAQ.",
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
    link: { href: "/faq", label: "Read the FAQ" },
  },
];

export default function ContactPage() {
  const showForm = formsWork();
  const { contact, hours } = siteConfig;
  const whatsapp = whatsappUrl();
  const details = [
    contact.email && { icon: Mail, label: "Email", text: contact.email, href: `mailto:${contact.email}` },
    contact.phone && { icon: Phone, label: "Phone", text: contact.phone, href: `tel:${contact.phone.replace(/[^\d+]/g, "")}` },
    whatsapp && { icon: MessageCircle, label: "WhatsApp", text: "Message us", href: whatsapp },
    contact.address && { icon: MapPin, label: "Address", text: contact.address, href: undefined },
    hours && { icon: Clock, label: "Working hours", text: hours, href: undefined },
  ].filter((d) => !!d);
  // An address or working hours alone are not a way to send us a message.
  const canReachUs = showForm || details.some((d) => d.href);
  // /book shows the calendar when a link is set, or else the request form when forms work.
  const calendar = !!bookingUrlFor("call");
  const canBook = calendar || showForm;
  const routes = canBook
    ? [
        {
          ...CALL_ROUTE,
          body: calendar
            ? "Book a call at a time that suits your time zone."
            : "Ask for a call and tell us what you'd like to talk about.",
        },
        ...ROUTES,
      ]
    : ROUTES;

  let lead = "We're still setting up our contact details. Until then, you may find your answer in the FAQ.";
  if (canReachUs) {
    lead = canBook
      ? "Tell us about your business and what you'd like to change. If you'd rather talk, book a call."
      : "Tell us about your business and what you'd like to change.";
  } else if (canBook) {
    lead = "We can't receive messages through this page yet, but you can book a call or find your answer in the FAQ.";
  }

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
        lead={lead}
        primary={!canReachUs && canBook ? { label: "Book a call", href: "/book" } : null}
        secondary={canReachUs ? undefined : { label: "Read the FAQ", href: "/faq" }}
      />

      <section aria-label="Contact" className="bg-background pb-24 sm:pb-32">
        <div className="container-site grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="grid content-start gap-6">
            {details.length > 0 && (
              <ul className="grid gap-3 sm:grid-cols-2">
                {details.map(({ icon: Icon, label, text, href }) => (
                  <li key={label} className="flex gap-4 rounded-3xl border border-mist-200 bg-white p-5">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-mist-100 text-brand-700">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm text-night-600">{label}</span>
                      {href ? (
                        <a
                          href={href}
<<<<<<< HEAD
                          {...(href.startsWith("https:") && { target: "_blank", rel: "noopener noreferrer" })}
=======
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
                          className="rounded-sm font-semibold break-words text-brand-700 underline underline-offset-4 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60"
                        >
                          {text}
                          {href.startsWith("https:") && <span className="sr-only"> (opens a new tab)</span>}
                        </a>
                      ) : (
                        <span className="font-semibold text-night-950">{text}</span>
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
              <div className="flex gap-4 rounded-3xl border border-blush-200 bg-blush-50 p-6 sm:p-8">
                <Info className="mt-0.5 size-6 shrink-0 text-blush-800" aria-hidden />
                <div>
<<<<<<< HEAD
                  <h2 className="font-display text-display-4 font-bold text-night-950">Messages open soon</h2>
=======
                  <h2 className="font-display text-display-4 font-bold text-night-950">Contact details are coming soon</h2>
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
                  <p className="mt-2 leading-relaxed text-night-700">
                    We can&apos;t receive messages through this page yet. Please check back later.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div>
<<<<<<< HEAD
            <h2 className="font-display text-display-3 font-bold text-night-950">Other ways in</h2>
            <ul className="mt-6 grid gap-7">
              {routes.map((r) => (
                <li key={r.title} className="flex gap-4">
                  <SpotTile icon={r.icon} size="md" tone="mist" />
                  <div>
                    <h3 className="font-semibold text-night-950">{r.title}</h3>
                    <p className="mt-1 text-[0.9375rem] leading-relaxed text-night-600">{r.body}</p>
                    <ArrowLink href={r.link.href} className="mt-2.5">
                      {r.link.label}
                    </ArrowLink>
=======
            <h2 className="font-display text-display-3 font-bold text-night-950">What to tell us</h2>
            <ul className="mt-6 grid gap-7">
              {HELP.map((h) => (
                <li key={h.title} className="flex gap-4">
                  <SpotTile icon={h.icon} size="md" tone="mist" />
                  <div>
                    <h3 className="font-semibold text-night-950">{h.title}</h3>
                    <p className="mt-1 text-[0.9375rem] leading-relaxed text-night-600">{h.body}</p>
                    {h.link && (
                      <ArrowLink href={h.link.href} className="mt-2.5">
                        {h.link.label}
                      </ArrowLink>
                    )}
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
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
