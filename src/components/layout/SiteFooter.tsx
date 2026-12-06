import { ArrowRight, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone, Twitter, Youtube } from "lucide-react";
import Link from "next/link";

import { Starfield } from "@/components/illustrations/Sky";
import { Separator } from "@/components/ui/separator";
import { footerColumns, legalLinks } from "@/lib/content/nav";
import { siteConfig, signInUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

import { BrandLogo } from "./Logo";

const SOCIAL = [
  { key: "linkedin", label: `${siteConfig.name} on LinkedIn`, icon: Linkedin },
  { key: "x", label: `${siteConfig.name} on X`, icon: Twitter },
  { key: "youtube", label: `${siteConfig.name} on YouTube`, icon: Youtube },
  { key: "instagram", label: `${siteConfig.name} on Instagram`, icon: Instagram },
] as const;

const linkClass =
  "rounded-sm text-[0.9375rem] text-white/75 transition-colors outline-none hover:text-white focus-visible:text-white focus-visible:ring-[3px] focus-visible:ring-white/40";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const { contact, social, legalName } = siteConfig;
  const socials = SOCIAL.filter((s) => social[s.key]);
  const details = [
    contact.email && { icon: Mail, text: contact.email, href: `mailto:${contact.email}` },
    contact.phone && { icon: Phone, text: contact.phone, href: `tel:${contact.phone.replace(/\s+/g, "")}` },
    contact.whatsapp && { icon: MessageCircle, text: "Message us on WhatsApp", href: `https://wa.me/${contact.whatsapp}` },
  ].filter((d) => !!d);

  return (
    <footer className="bg-deep relative isolate overflow-hidden text-white">
      <Starfield quiet className="-z-10" />
      <div aria-hidden className="bg-glow pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-72 opacity-35" />
      <div className="container-site relative pt-16 pb-10 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_3fr]">
          <div className="max-w-xs">
            <BrandLogo variant="horizontal" className="h-11" />
            <p className="mt-5 text-[0.9375rem] leading-relaxed text-white/75">
              Search company records, see four scores on each one, and pay only for the records you choose to unlock.
            </p>
            {(details.length > 0 || contact.address) && (
              <ul className="mt-6 grid gap-2.5">
                {details.map(({ icon: Icon, text, href }) => (
                  <li key={href} className="flex items-center gap-2">
                    <Icon className="size-4 shrink-0 text-gold-400" aria-hidden />
                    <a className={linkClass} href={href}>
                      {text}
                    </a>
                  </li>
                ))}
                {contact.address && (
                  <li className="flex items-start gap-2 text-[0.9375rem] text-white/75">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-gold-400" aria-hidden />
                    <span>{contact.address}</span>
                  </li>
                )}
              </ul>
            )}
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <p className="text-sm font-semibold text-gold-300">{col.title}</p>
                <ul className="mt-4 grid gap-3">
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

        <Separator className="mt-14 bg-white/15" />
        <div className="flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-display-4 font-bold sm:text-[1.75rem]">
            Who will you call first?{" "}
            <Link
              href="/signup"
              className="group inline-flex items-center gap-2 rounded-md text-gold-300 outline-none hover:text-gold-200 focus-visible:ring-[3px] focus-visible:ring-white/40"
            >
              Start free
              <ArrowRight className="size-6 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </p>
          {socials.length > 0 && (
            <ul className="flex gap-2">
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
            </ul>
          )}
        </div>
        <Separator className="bg-white/15" />

        <div className="flex flex-col gap-4 pt-6 text-sm text-white/65 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} prefetch={false} className={cn(linkClass, "text-sm")}>
                  {link.title}
                </Link>
              </li>
            ))}
            <li>
              <a href={signInUrl} className={cn(linkClass, "text-sm")}>
                Sign in
              </a>
            </li>
          </ul>
          <p>
            © {year} {legalName || siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
