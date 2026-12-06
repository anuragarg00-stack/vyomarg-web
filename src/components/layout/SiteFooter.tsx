import { ArrowRight, Clock, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone, Twitter, Youtube } from "lucide-react";
import Link from "next/link";

import { Starfield } from "@/components/illustrations/Sky";
import { Separator } from "@/components/ui/separator";
import { footerColumns, legalLinks } from "@/lib/content/nav";
import { siteConfig, whatsappUrl } from "@/lib/site";
import { cn, listText } from "@/lib/utils";

<<<<<<< HEAD
import { CookieSettingsButton } from "./Consent";
=======
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
import { BrandLogo } from "./Logo";

const SOCIAL = [
  { key: "linkedin", label: `${siteConfig.name} on LinkedIn`, icon: Linkedin },
  { key: "x", label: `${siteConfig.name} on X`, icon: Twitter },
  { key: "youtube", label: `${siteConfig.name} on YouTube`, icon: Youtube },
  { key: "instagram", label: `${siteConfig.name} on Instagram`, icon: Instagram },
] as const;

/** Profiles with no icon of their own: shown as named links. */
const PROFILES = [
  { key: "upwork", label: "Upwork" },
  { key: "clutch", label: "Clutch" },
] as const;

/** The padding makes each link at least 32px tall to tap; the lists' gaps allow for it. */
const linkClass =
  "inline-block rounded-sm py-1.5 text-[0.9375rem] text-white/75 transition-colors outline-none hover:text-white focus-visible:text-white focus-visible:ring-[3px] focus-visible:ring-white/40";

/** For comparing profile links: case, spaces and a trailing slash don't count. */
const sameLink = (href: string) => href.trim().replace(/\/+$/, "").toLowerCase();

const pillClass =
  "inline-flex h-11 items-center rounded-full border border-white/15 px-4 text-sm font-semibold text-white/80 transition-colors outline-none hover:bg-white/10 hover:text-white focus-visible:ring-[3px] focus-visible:ring-white/40";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const { contact, social, legalName, hours, badges, payments, analyticsId } = siteConfig;
  const socials = SOCIAL.filter((s) => social[s.key]);
  // An Upwork or Clutch profile that is also listed as a badge shows once, as the badge.
  const badgeLinks = new Set(badges.map((b) => sameLink(b.href)));
  const profiles = PROFILES.filter((p) => social[p.key] && !badgeLinks.has(sameLink(social[p.key])));
  const whatsapp = whatsappUrl();
  const details = [
    contact.email && { icon: Mail, text: contact.email, href: `mailto:${contact.email}` },
    contact.phone && { icon: Phone, text: contact.phone, href: `tel:${contact.phone.replace(/[^\d+]/g, "")}` },
    whatsapp && { icon: MessageCircle, text: "Message us on WhatsApp", href: whatsapp },
  ].filter((d) => !!d);

  return (
    <footer className="bg-deep relative isolate overflow-hidden border-t border-white/10 text-white">
      <Starfield quiet className="-z-10" />
      <div aria-hidden className="bg-glow pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-72 opacity-35" />
      <div className="container-site relative pt-16 pb-10 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_3fr]">
          <div className="max-w-xs">
<<<<<<< HEAD
            <BrandLogo className="h-14" />
=======
            <BrandLogo variant="horizontal" className="h-11" />
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
            <p className="mt-5 text-[0.9375rem] leading-relaxed text-white/75">
              We help businesses get more leads, more sales and better technology, from marketing to apps to AI.
            </p>
            {/* The lines that are not links get the links' padding, to keep one rhythm. */}
            {(details.length > 0 || contact.address || hours) && (
              <ul className="mt-4.5 grid">
                {details.map(({ icon: Icon, text, href }) => (
                  <li key={href} className="flex items-center gap-2">
                    <Icon className="size-4 shrink-0 text-gold-400" aria-hidden />
<<<<<<< HEAD
                    <a className={linkClass} href={href} {...(href.startsWith("https:") && { target: "_blank", rel: "noopener noreferrer" })}>
=======
                    <a className={linkClass} href={href}>
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
                      {text}
                    </a>
                  </li>
                ))}
                {contact.address && (
<<<<<<< HEAD
                  <li className="flex items-start gap-2 py-1.5 text-[0.9375rem] text-white/75">
=======
                  <li className="flex items-start gap-2 text-[0.9375rem] text-white/75">
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
                    <MapPin className="mt-0.5 size-4 shrink-0 text-gold-400" aria-hidden />
                    <span>{contact.address}</span>
                  </li>
                )}
                {hours && (
                  <li className="flex items-start gap-2 py-1.5 text-[0.9375rem] text-white/75">
                    <Clock className="mt-0.5 size-4 shrink-0 text-gold-400" aria-hidden />
                    <span>{hours}</span>
                  </li>
                )}
              </ul>
            )}
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {footerColumns.map((col) => (
              <div key={col.title}>
<<<<<<< HEAD
                {/* A column with an overview page ("All services") links its title there. */}
                <p className="text-sm font-semibold text-gold-300">
                  {col.href ? (
                    <Link
                      href={col.href}
                      prefetch={false}
                      className="inline-block rounded-sm py-1.5 underline-offset-4 transition-colors outline-none hover:text-gold-200 hover:underline focus-visible:ring-[3px] focus-visible:ring-white/40"
                    >
                      {col.title}
                    </Link>
                  ) : (
                    <span className="inline-block py-1.5">{col.title}</span>
                  )}
                </p>
                <ul className="mt-1 grid gap-1">
=======
                <p className="text-sm font-semibold text-gold-300">{col.title}</p>
                <ul className="mt-4 grid gap-3">
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
                  {/* Not fetched in advance: the footer links to nearly every page,
                      and most visitors open none of them from here. */}
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} prefetch={false} className={linkClass}>
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {(badges.length > 0 || payments.length > 0) && (
          <div className="mt-12 flex flex-col gap-4 text-sm text-white/70 md:flex-row md:items-center md:justify-between">
            {badges.length > 0 && (
              <ul aria-label="Profiles and listings" className="flex flex-wrap gap-2">
                {badges.map((b) => (
                  <li key={b.href}>
                    <a href={b.href} target="_blank" rel="noopener noreferrer" className={pillClass}>
                      {b.name}
                      <span className="sr-only"> (opens a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
            {payments.length > 0 && <p>International payments by {listText(payments)}.</p>}
          </div>
        )}

        <Separator className="mt-12 bg-white/15" />
        <div className="flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-display-4 font-bold sm:text-[1.75rem]">
            Ready to talk about growth?{" "}
            <Link
<<<<<<< HEAD
              href="/book"
=======
              href="/signup"
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
              className="group inline-flex items-center gap-2 rounded-md text-gold-300 outline-none hover:text-gold-200 focus-visible:ring-[3px] focus-visible:ring-white/40"
            >
              Book a call
              <ArrowRight className="size-6 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </p>
          {(socials.length > 0 || profiles.length > 0) && (
            <ul className="flex flex-wrap gap-2">
              {socials.map(({ key, label, icon: Icon }) => (
                <li key={key}>
                  <a
                    href={social[key]}
                    aria-label={label}
                    rel="noopener noreferrer"
                    target="_blank"
                    className="grid size-11 place-items-center rounded-full border border-white/15 text-white/80 transition-colors outline-none hover:bg-white/10 hover:text-white focus-visible:ring-[3px] focus-visible:ring-white/40"
                  >
                    <Icon className="size-5" aria-hidden />
                  </a>
                </li>
              ))}
              {profiles.map(({ key, label }) => (
                <li key={key}>
                  <a href={social[key]} rel="noopener noreferrer" target="_blank" className={pillClass}>
                    {label}
                    <span className="sr-only"> profile (opens a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <Separator className="bg-white/15" />

        {/* The spacing allows for the links' padding. */}
        <div className="flex flex-col gap-2.5 pt-4.5 text-sm text-white/65 md:flex-row md:items-center md:justify-between md:gap-4">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} prefetch={false} className={cn(linkClass, "text-sm")}>
                  {link.title}
                </Link>
              </li>
            ))}
            {analyticsId && (
              <li>
                <CookieSettingsButton className={cn(linkClass, "cursor-pointer text-sm")} />
              </li>
            )}
          </ul>
          <p>
            © {year} {legalName || siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
