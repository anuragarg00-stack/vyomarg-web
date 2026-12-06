import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

// Stop the build when an address setting is mistyped. Without the https://, the
<<<<<<< HEAD
// browser treats it as a page on this website.
for (const name of ["NEXT_PUBLIC_SITE_URL", "NEXT_PUBLIC_BOOKING_URL", "NEXT_PUBLIC_AUDIT_BOOKING_URL"]) {
=======
// browser treats it as a page on this website: sign-ups would post here, and
// "Sign in" would lead to a missing page.
for (const name of ["NEXT_PUBLIC_SITE_URL", "NEXT_PUBLIC_APP_URL", "NEXT_PUBLIC_API_BASE_URL"]) {
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
  const value = process.env[name];
  if (value && !/^https?:\/\/[^/]/.test(value)) {
    throw new Error(`${name} must start with https://, or http:// for local work.`);
  }
}

<<<<<<< HEAD
// A warning, not an error, so that a local production build can still be
// checked before the address is known. The config loads once per build
// worker, and the workers inherit this flag, so the warning prints once.
if (!isDev && !process.env.NEXT_PUBLIC_SITE_URL && !process.env.VY_SITE_URL_WARNED) {
  process.env.VY_SITE_URL_WARNED = "1";
  console.warn(
    "\n⚠ NEXT_PUBLIC_SITE_URL is not set, so canonical URLs, the sitemap and the share tags (Open Graph and X) will point at http://localhost:3500. Set it to the site's public address, starting with https://, before building for launch.\n",
  );
}

=======
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
/** The origin of a URL setting, or nothing when it is blank or malformed. */
function originOf(value: string | undefined): string[] {
  if (!value) return [];
  try {
    return [new URL(value).origin];
  } catch {
    return [];
  }
}

/** The booking calendars' sites (general calls and the Free Growth Audit), each once. */
const bookingOrigins = [
  ...new Set([...originOf(process.env.NEXT_PUBLIC_BOOKING_URL), ...originOf(process.env.NEXT_PUBLIC_AUDIT_BOOKING_URL)]),
];

/** Google Analytics loads only when an ID is set, and then only after the visitor agrees (Consent.tsx). */
const analytics = process.env.NEXT_PUBLIC_GA_ID
  ? {
      script: ["https://www.googletagmanager.com"],
      connect: ["https://www.google-analytics.com", "https://*.google-analytics.com", "https://*.analytics.google.com", "https://www.googletagmanager.com"],
      img: ["https://www.google-analytics.com", "https://www.googletagmanager.com"],
    }
  : { script: [], connect: [], img: [] };

/**
 * The site loads nothing from other origins of its own accord: fonts are
 * self-hosted by next/font and images live in the project. Two exceptions,
 * each only when it is set up: the booking calendars (Calendly or Cal.com, for
 * calls and for the Free Growth Audit), shown in a frame once the visitor opens
 * one, and Google Analytics, once the visitor agrees to it.
 */
const csp = [
  "default-src 'self'",
  [`script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`, ...analytics.script].join(" "),
  "style-src 'self' 'unsafe-inline'",
  ["img-src 'self' data: blob:", ...analytics.img].join(" "),
  "font-src 'self' data:",
  ["connect-src 'self'", ...analytics.connect, ...(isDev ? ["ws://localhost:*", "http://localhost:*"] : [])].join(" "),
  ["frame-src", ...(bookingOrigins.length ? bookingOrigins : ["'none'"])].join(" "),
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  ...(isDev ? [] : [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" }]),
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  experimental: {
    // Tree-shake the icon set so a page ships only what it uses.
    optimizePackageImports: ["lucide-react"],
  },
  // The project sits beside other Node projects; keep file tracing inside this one.
  outputFileTracingRoot: __dirname,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
