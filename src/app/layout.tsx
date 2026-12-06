import type { Metadata, Viewport } from "next";
import { Caveat, Mona_Sans } from "next/font/google";

import { Consent } from "@/components/layout/Consent";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
<<<<<<< HEAD
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
=======
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
import { PauseOffscreen } from "@/components/motion/PauseOffscreen";
import { shareImage } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

import "./globals.css";

// Mona Sans and Caveat are preloaded, but only when the site is built on Linux
// or macOS: on Windows, this version of Next.js leaves the preload tags out.

// One family for the whole site: wide and bold for headings, normal for
// reading. Its italic carries the emphasised words in headings.
const mona = Mona_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  style: ["normal", "italic"],
  variable: "--font-mona",
  display: "swap",
});

// The handwritten notes beside headings.
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    // The home page's address. Every other page sets its own through pageMetadata (seo.ts).
    url: "/",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [shareImage],
  },
  icons: {
    icon: [
      { url: "/brand/bd-mark.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: siteConfig.themeColor,
  colorScheme: "light",
};

/**
 * Lets content start hidden so it can appear on scroll, unless the visitor asked
 * for less motion. It must run before the first paint. If the page's JavaScript
 * hasn't started after 4 seconds (see useShown.ts), everything is shown.
 */
const MOTION_SCRIPT = `(function(d){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.dataset.motion="";setTimeout(function(){if(!("ready" in d.dataset))delete d.dataset.motion},4000)})(document.documentElement)`;

/** Only the details that are set: nothing here is invented. */
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  ...(siteConfig.legalName && { legalName: siteConfig.legalName }),
  url: siteConfig.url,
  logo: `${siteConfig.url}/icons/icon-512.png`,
  description: siteConfig.description,
  ...(siteConfig.contact.email && { email: siteConfig.contact.email }),
  ...(siteConfig.contact.phone && { telephone: siteConfig.contact.phone }),
  ...(siteConfig.contact.address && { address: siteConfig.contact.address }),
  sameAs: Object.values(siteConfig.social).filter(Boolean),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The script below adds an attribute to <html> before React starts, which is expected.
    <html lang="en-GB" className={`${mona.variable} ${caveat.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_SCRIPT }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-night-950 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:px-5 focus:py-3"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
<<<<<<< HEAD
        <WhatsAppButton />
        {siteConfig.analyticsId && (
          <Consent analyticsId={siteConfig.analyticsId} calendar={Boolean(siteConfig.bookingUrl || siteConfig.auditBookingUrl)} />
        )}
=======
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
        <PauseOffscreen />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      </body>
    </html>
  );
}
