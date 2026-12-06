"use client";

import Link from "next/link";
import Script from "next/script";
import * as React from "react";

import { Button } from "@/components/ui/button";

/*
 * Cookie consent, for analytics only. The site sets no cookies of its own, so
 * without an analytics ID this renders nothing. With one, analytics loads only
 * after the visitor says yes, and "Cookie settings" in the footer reopens the
 * choice.
 */

const KEY = "vy-consent";
type Choice = "yes" | "no";
const OPEN_EVENT = "vy:cookie-settings";

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

/*
 * Local storage throws when the browser blocks it (some privacy settings, some
 * embedded browsers). Then the choice lives only in this page's state, and the
 * question comes back on the next page load.
 */
function readChoice(): Choice | null {
  try {
    const saved = window.localStorage.getItem(KEY);
    return saved === "yes" || saved === "no" ? saved : null;
  } catch {
    return null;
  }
}

function saveChoice(value: Choice) {
  try {
    window.localStorage.setItem(KEY, value);
  } catch {
    // Kept in state only.
  }
}

/**
 * Removes the Google Analytics cookies (_ga, and _ga_ followed by an ID). GA4
 * sets them on the widest domain it can, such as .example.com for
 * www.example.com, so each one is expired on the bare host and on every parent
 * domain. The browser ignores a parent it wouldn't accept (a public suffix such
 * as .co.uk), so trying them all is safe.
 */
function removeAnalyticsCookies() {
  const names = document.cookie
    .split(";")
    .map((part) => part.split("=")[0]?.trim() ?? "")
    .filter((name) => name === "_ga" || name.startsWith("_ga_"));
  const labels = window.location.hostname.split(".");
  const domains = labels.length > 1 ? labels.slice(0, -1).map((_, i) => `.${labels.slice(i).join(".")}`) : [];
  for (const name of names) {
    const expired = `${name}=; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT; Path=/`;
    document.cookie = expired;
    for (const domain of domains) document.cookie = `${expired}; Domain=${domain}`;
  }
}

export function Consent({
  analyticsId,
  calendar = false,
}: {
  analyticsId: string;
  /** True when a booking calendar is set up, since it sets its own cookies once opened. */
  calendar?: boolean;
}) {
  const [choice, setChoice] = React.useState<Choice | null>(null);
  const [open, setOpen] = React.useState(false);
  /** Counts the times "Cookie settings" asked for the banner. */
  const [asked, setAsked] = React.useState(0);
  const firstButton = React.useRef<HTMLButtonElement>(null);
  /** Where the focus was when "Cookie settings" was used, to go back to afterwards. */
  const returnFocus = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    const saved = readChoice();
    if (saved) setChoice(saved);
    else setOpen(true);
    const reopen = () => {
      if (document.activeElement instanceof HTMLElement && document.activeElement !== document.body) {
        returnFocus.current = document.activeElement;
      }
      setAsked((n) => n + 1);
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  // On a first visit the banner waits quietly. Asked for on purpose, it takes the focus.
  React.useEffect(() => {
    if (open && asked > 0) firstButton.current?.focus();
  }, [open, asked]);

  const decide = (value: Choice) => {
    saveChoice(value);
    setChoice(value);
    setOpen(false);
    // Saying no after a yes: the analytics already loaded can't be unloaded, so
    // stop it, remove its cookies and start afresh.
    if (value === "no" && choice === "yes") {
      (window as unknown as Record<string, unknown>)[`ga-disable-${analyticsId}`] = true;
      removeAnalyticsCookies();
      window.location.reload();
      return;
    }
    returnFocus.current?.focus();
    returnFocus.current = null;
  };

  return (
    <>
      {choice === "yes" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(analyticsId)}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config",${JSON.stringify(analyticsId)});`}
          </Script>
        </>
      )}
      {open && (
        <section
          aria-label="Cookie choice"
          className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-2xl rounded-3xl border border-mist-200 bg-white p-5 text-night-950 shadow-float sm:inset-x-6 sm:bottom-6 sm:p-6"
        >
          <p className="font-semibold">Can we measure how the site is used?</p>
          <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-night-600">
            With your permission, Google Analytics sets cookies that count visits and the pages people read. Nothing else
            on this site uses cookies{calendar ? ", apart from the booking calendar if you open it" : ""}.{" "}
            <Link href="/cookies" className="font-semibold text-brand-700 underline underline-offset-4">
              Cookie policy
            </Link>
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Button ref={firstButton} onClick={() => decide("yes")}>
              Allow analytics
            </Button>
            <Button variant="outline" onClick={() => decide("no")}>
              No thanks
            </Button>
          </div>
        </section>
      )}
    </>
  );
}

/** The footer button that reopens the choice. Shown only when analytics is set up. */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openCookieSettings} className={className}>
      Cookie settings
    </button>
  );
}
