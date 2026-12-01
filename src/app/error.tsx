"use client";

import Link from "next/link";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";

/** Shown when a page fails. The header and footer still work. */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="bg-gradient-to-b from-peach-50 to-background pt-40 pb-32 sm:pt-48">
      <div className="container-site max-w-2xl text-center">
        <h1 className="font-display text-display-2 font-bold text-prussian-950">Something went wrong</h1>
        <p className="mt-5 text-lead text-prussian-600">This page couldn&apos;t load. Please try again.</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button size="lg" onClick={reset}>
            Try again
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/">Go to the home page</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
