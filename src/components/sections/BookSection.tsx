import { Clock, Mail, MessageCircle } from "lucide-react";

import { HorizonEdge, Starfield } from "@/components/illustrations/Sky";
import { CalendarEmbed } from "@/components/forms/CalendarEmbed";
import { ContactForm } from "@/components/forms/ContactForm";
import { HandNote } from "@/components/motion/Doodles";
import { Reveal, Rise } from "@/components/motion/Reveal";
import { TOPICS } from "@/lib/content/topics";
import { formsWork } from "@/lib/forms";
import { bookingUrlFor, siteConfig, whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

import { ArrowLink } from "./primitives";

type Step = { title: string; body: string };

/** How the visitor reaches us from this band: whatever the band actually shows. */
type Way = "calendar" | "form" | "email" | "later";

/** Step one describes what is on screen, so it changes with the way in. */
const FIRST: Record<"call" | "audit", Record<Way, Step>> = {
  call: {
    calendar: { title: "Tell us where you are", body: "Pick a time that suits you in the calendar." },
    form: { title: "Tell us where you are", body: "Send the form with a few lines about your business." },
    email: { title: "Tell us where you are", body: "Email us a few lines about your business." },
    later: { title: "Tell us where you are", body: "Send us a few lines about your business." },
  },
  audit: {
    calendar: { title: "Pick a time", body: "Choose a time that suits you in the calendar." },
    form: { title: "Tell us about your business", body: "Send the form with your website and what you'd like to improve: leads, sales, ads or tools." },
    email: { title: "Tell us about your business", body: "Email us your website and what you'd like to improve: leads, sales, ads or tools." },
    later: { title: "Tell us about your business", body: "Send us your website and what you'd like to improve: leads, sales, ads or tools." },
  },
};

const THEN: Record<"call" | "audit", Step[]> = {
  call: [
    { title: "Talk it through", body: "A call where we listen, ask questions and share first ideas." },
    { title: "Get a clear next step", body: "If we can help, you get a written proposal with the scope, timeline and price." },
  ],
  audit: [
    {
      title: "Talk it through",
      body: "On the call we look at how you win customers today: your marketing, your website, your sales process and your tools.",
    },
    { title: "Leave with a first step", body: "We suggest where to start. If you'd like our help, we send a written proposal." },
  ],
};

/** A column of the band. On /book the band opens the page, so it moves in with CSS alone and never waits for JavaScript. */
function Column({ opening, ...props }: { opening: boolean; id?: string; delay?: number; className?: string; children: React.ReactNode }) {
  return opening ? <Rise fade={false} {...props} /> : <Reveal {...props} />;
}

/**
 * The booking band: what happens next, and either the booking calendar (when a
 * Calendly or Cal.com link is set in site.ts) or a request form. The form
 * column has the id "<id>-form": link to that from a hero button, so on a phone
 * the form, not the heading, comes into view.
 */
export function BookSection({
  id = "book",
  kind = "call",
  title,
  lead,
  note,
  edgeClassName,
  as: Heading = "h2",
  className,
}: {
  id?: string;
  /** "h1" when the band is the page itself (/book). */
  as?: "h1" | "h2";
  kind?: "call" | "audit";
  title: React.ReactNode;
  lead?: React.ReactNode;
  note?: string;
  /** Draw a curved top edge in the colour of the section above (a text colour class). */
  edgeClassName?: string;
  className?: string;
}) {
  const { contact, hours } = siteConfig;
  const bookingUrl = bookingUrlFor(kind);
  const way: Way = bookingUrl ? "calendar" : formsWork() ? "form" : contact.email ? "email" : "later";
  const steps = [FIRST[kind][way], ...THEN[kind]];
  const whatsapp = whatsappUrl();
  const opening = Heading === "h1";
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={cn("relative isolate overflow-hidden bg-night-950 text-white", className)}>
      {edgeClassName && <HorizonEdge className={edgeClassName} />}
      <Starfield quiet className="-z-10" />
      {/* The dawn glow fades out before the bottom edge, so it never meets the next band (or the footer) in a hard line. */}
      <div
        aria-hidden
        className="bg-glow pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3 opacity-60 [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
      />
      <div className="section-y container-site grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Column opening={opening} className="flex flex-col items-start gap-4">
          {note && <HandNote tone="dark">{note}</HandNote>}
          <Heading id={`${id}-heading`} className={cn("font-display font-bold", Heading === "h1" ? "text-display-1" : "text-display-2")}>
            {title}
          </Heading>
          {lead && <p className="text-lead text-white/80">{lead}</p>}
          <ol className="mt-4 grid gap-5">
            {steps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[2.5rem_1fr] items-start gap-4">
                <span className="grid size-10 place-items-center rounded-full border-2 border-gold-400 font-display font-bold text-gold-300">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold">{step.title}</p>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-white/75">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
          {(contact.email || whatsapp || hours) && (
            <ul className="mt-4 grid gap-2.5 text-[0.9375rem] text-white/80">
              {hours && (
                <li className="flex items-start gap-2">
                  <Clock className="mt-0.5 size-4 shrink-0 text-gold-400" aria-hidden />
                  {hours}
                </li>
              )}
              {contact.email && (
                <li className="flex items-center gap-2">
                  <Mail className="size-4 shrink-0 text-gold-400" aria-hidden />
                  <a href={`mailto:${contact.email}`} className="rounded-sm underline decoration-white/30 underline-offset-4 outline-none hover:decoration-white focus-visible:ring-[3px] focus-visible:ring-white/40">
                    {contact.email}
                  </a>
                </li>
              )}
              {whatsapp && (
                <li className="flex items-center gap-2">
                  <MessageCircle className="size-4 shrink-0 text-gold-400" aria-hidden />
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-sm underline decoration-white/30 underline-offset-4 outline-none hover:decoration-white focus-visible:ring-[3px] focus-visible:ring-white/40">
                    Message us on WhatsApp<span className="sr-only"> (opens a new tab)</span>
                  </a>
                </li>
              )}
            </ul>
          )}
        </Column>
        <Column opening={opening} id={`${id}-form`} delay={0.1}>
          {bookingUrl ? (
            <>
              <CalendarEmbed url={bookingUrl} tone="dark" />
              <p className="mt-5 text-center text-[0.9375rem] text-white/75">
                Prefer to write first?{" "}
                <ArrowLink href="/contact" tone="dark">
                  Send us a message
                </ArrowLink>
              </p>
            </>
          ) : way === "form" ? (
            <ContactForm kind={kind} topics={TOPICS} className="text-night-950" />
          ) : (
            // Neither a calendar nor a working form: say so rather than show a form that can't send.
            <div className="rounded-3xl border border-white/15 bg-white/5 p-8 text-center sm:p-10">
              <p className="font-display text-display-4 font-bold">Online booking opens soon</p>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/75">
                {contact.email ? (
                  <>
                    Until then, email us at{" "}
                    <a href={`mailto:${contact.email}`} className="font-semibold text-gold-300 underline underline-offset-4">
                      {contact.email}
                    </a>{" "}
                    and we&apos;ll find a time together.
                  </>
                ) : (
                  "Please check back soon."
                )}
              </p>
            </div>
          )}
        </Column>
      </div>
    </section>
  );
}
