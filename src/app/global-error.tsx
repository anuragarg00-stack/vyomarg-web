"use client";

import { useEffect } from "react";

import { BrandLogo } from "@/components/layout/Logo";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

import "./globals.css";

/**
 * Shown when the root layout itself fails, so it replaces the whole page,
 * header and footer included, and needs its own <html> and <body>. error.tsx
 * covers every other failure.
 */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en-GB">
      <head>
        <title>{`Something went wrong | ${siteConfig.name}`}</title>
      </head>
      <body className="bg-night-950 text-white">
        <main className="grid min-h-svh place-items-center px-6 py-16">
          <div className="max-w-xl text-center">
            <BrandLogo className="mx-auto h-12" />
            <h1 className="mt-10 font-display text-display-3 font-bold">Something went wrong</h1>
            <p className="mt-5 text-lead text-white/75">This page couldn&apos;t load. Please try again.</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Button size="lg" variant="gold" onClick={reset}>
                Try again
              </Button>
              <Button asChild size="lg" variant="glass">
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full page load starts afresh, since the site's own layout is what failed */}
                <a href="/">Go to the home page</a>
              </Button>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
