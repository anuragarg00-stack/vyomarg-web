import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

// Stop the build when an address setting is mistyped. Without the https://, the
// browser treats it as a page on this website: sign-ups would post here, and
// "Sign in" would lead to a missing page.
for (const name of ["NEXT_PUBLIC_SITE_URL", "NEXT_PUBLIC_APP_URL", "NEXT_PUBLIC_API_BASE_URL"]) {
  const value = process.env[name];
  if (value && !/^https?:\/\/[^/]/.test(value)) {
    throw new Error(`${name} must start with https://, or http:// for local work.`);
  }
}

/** The origin of a URL setting, or nothing when it is blank or malformed. */
function originOf(value: string | undefined): string[] {
  if (!value) return [];
  try {
    return [new URL(value).origin];
  } catch {
    return [];
  }
}

/**
 * The site loads nothing from other origins: fonts are self-hosted by next/font
 * and images live in the project. The one exception is the sign-up form, which
 * calls the API from the visitor's browser so that the API's per-address rate
 * limit applies to each visitor and not to this server as a whole.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  ["connect-src 'self'", ...originOf(process.env.NEXT_PUBLIC_API_BASE_URL), ...(isDev ? ["ws://localhost:*", "http://localhost:*"] : [])].join(" "),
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
