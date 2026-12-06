"use server";

import { headers } from "next/headers";

import { TOPICS } from "@/lib/content/topics";
import { siteConfig } from "@/lib/site";
import { checkCompany, checkEmail, checkMessage, checkName, checkSite } from "@/lib/validation";

/** A plain message, a request for a call, or a request for the Free Growth Audit. */
export type FormKind = "message" | "call" | "audit";

export type ContactInput = {
  kind: FormKind;
  name: string;
  email: string;
  company: string;
  /** The sender's own website. Optional. */
  site: string;
  /** What they want help with: one of TOPICS, or empty. */
  topic: string;
  message: string;
  /**
   * A field people never see, named so that browsers don't autofill it.
   * Anything in it suggests a bot filled in the form.
   */
  hp_ref: string;
};

const HEADING: Record<FormKind, string> = {
  message: "New message",
  call: "New call request",
  audit: "New Free Growth Audit request",
};

export type ContactResult =
  | { ok: true; /** Printed in the terminal instead of sent. Development only. */ printed?: boolean }
  | { ok: false; message: string; fieldErrors?: Partial<Record<keyof ContactInput, string>> };

const WINDOW_MS = 10 * 60_000;
/** For one IP address, and separately for one email address. */
const MAX_PER_WINDOW = 5;
/** For all senders together, because a sender can make up a new address for each message. */
const MAX_FOR_EVERYONE = 60;
<<<<<<< HEAD
/** Sending times per sender, keyed "ip:…" or "email:…". */
=======
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
const recent = new Map<string, number[]>();
/** Sending times of every message, for the overall limit. */
let everyone: number[] = [];

/** Drops sending times older than the window, and any sender left with none. */
function forgetOld(now: number) {
  everyone = everyone.filter((t) => now - t <= WINDOW_MS);
  for (const [key, times] of recent) {
    const fresh = times.filter((t) => now - t <= WINDOW_MS);
    if (fresh.length > 0) recent.set(key, fresh);
    else recent.delete(key);
  }
}

// The privacy policy says IP and email addresses are kept for no more than
// about 20 minutes (the 10-minute window, plus up to 10 minutes until this
// sweep), so don't wait for the next message to remove them. unref() lets the
// server stop while this waits.
setInterval(() => forgetOld(Date.now()), WINDOW_MS).unref();

/** Drops sending times older than the window, and any address left with none. */
function forgetOld(now: number) {
  for (const [key, times] of recent) {
    const fresh = times.filter((t) => now - t <= WINDOW_MS);
    if (fresh.length > 0) recent.set(key, fresh);
    else recent.delete(key);
  }
}

// The privacy policy says addresses are kept for a short time, so don't wait for
// the next message to remove them. unref() lets the server stop while this waits.
setInterval(() => forgetOld(Date.now()), WINDOW_MS).unref();

/**
<<<<<<< HEAD
 * A light brake on repeat sending: 5 messages in 10 minutes from one IP address
 * and, separately, for one email address, and 60 from everyone together. It
 * lives in this server's memory (one instance's, on a host that runs several),
 * so it slows down abuse rather than stopping it. The overall limit also keeps
 * the lists small. Returns the message to show when a limit is reached, or
 * nothing when the message can go.
 */
function overLimit(keys: string[]): string | undefined {
  const now = Date.now();
  forgetOld(now);
  if (everyone.length >= MAX_FOR_EVERYONE) return "We've had a lot of messages in the last few minutes. Please try again in 10 minutes.";
  if (keys.some((key) => (recent.get(key)?.length ?? 0) >= MAX_PER_WINDOW)) {
    return "You've sent several messages. Wait a few minutes, then try again.";
  }
  everyone.push(now);
  for (const key of keys) recent.set(key, [...(recent.get(key) ?? []), now]);
}

/** How many proxies in front of the site add to X-Forwarded-For. Set TRUSTED_PROXY_HOPS to change it; 0 ignores the header. */
function proxyHops(): number {
  const hops = Number(process.env.TRUSTED_PROXY_HOPS ?? "1");
  return Number.isInteger(hops) && hops >= 0 ? hops : 1;
}

/**
 * The sender's IP address, for the rate limit.
 *
 * Anyone can send an X-Forwarded-For header with a made-up address in it, and
 * each proxy adds the address it was reached from to the end. So the first
 * entry is the sender's to choose, and only the entries the site's own proxies
 * added can be trusted. In order:
 *
 *  1. On Vercel, x-vercel-forwarded-for, which Vercel sets itself and a sender
 *     can't change. It is ignored elsewhere, where a sender could send it.
 *  2. The X-Forwarded-For entry added by the outermost trusted proxy: with
 *     TRUSTED_PROXY_HOPS proxies (1 unless set), the one that many places from
 *     the end. Set it to match your hosting, or to 0 when no proxy adds the header.
 *  3. x-real-ip, which proxies such as nginx are often set to send.
 *  4. "unknown", which puts every such sender under one shared limit.
 *
 * An IP address is at most 45 characters. Longer values are made up.
 */
function senderAddress(h: Headers): string {
  const clean = (v: string | null | undefined) => v?.trim().slice(0, 45) || "";
  if (process.env.VERCEL) {
    const vercel = clean(h.get("x-vercel-forwarded-for")?.split(",")[0]);
    if (vercel) return vercel;
  }
  const hops = proxyHops();
  const forwarded = h.get("x-forwarded-for");
  if (hops > 0 && forwarded) {
    const entries = forwarded.split(",").map((entry) => entry.trim()).filter(Boolean);
    // Fewer entries than proxies means the first proxy started the list, so its entry is still trustworthy.
    const entry = clean(entries[Math.max(0, entries.length - hops)]);
    if (entry) return entry;
  }
  return clean(h.get("x-real-ip")) || "unknown";
}

=======
 * A light brake on repeat sending. It lives in this server's memory and trusts
 * the address the proxy reports, so it slows down abuse rather than stopping it.
 * The overall limit also keeps the list of addresses small. Returns the message
 * to show when a limit is reached, or nothing when the message can go.
 */
function overLimit(key: string): string | undefined {
  const now = Date.now();
  forgetOld(now);
  let total = 0;
  for (const times of recent.values()) total += times.length;
  if (total >= MAX_FOR_EVERYONE) return "We've had a lot of messages in the last few minutes. Please try again in 10 minutes.";
  const times = recent.get(key) ?? [];
  if (times.length >= MAX_PER_WINDOW) return "You've sent several messages. Wait a few minutes, then try again.";
  recent.set(key, [...times, now]);
}

>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
/** Slack reads <…> as alerts and links, so send these characters as plain text. */
const plain = (v: string) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/** Line breaks in a name could make it look like extra lines of the message. */
const oneLine = (v: string) => plain(v.replace(/\s+/g, " "));

/** Checks a message from the contact form and passes it to CONTACT_WEBHOOK_URL. */
export async function sendMessage(input: ContactInput): Promise<ContactResult> {
  // Server actions are public endpoints: never trust the shape of what arrives.
  const text = (v: unknown) => (typeof v === "string" ? v : "");
  const name = text(input?.name).trim();
  const email = text(input?.email).trim();
  const company = text(input?.company).trim();
  const site = text(input?.site).trim();
  const topic = text(input?.topic).trim();
  const message = text(input?.message).trim();
  const kind: FormKind = input?.kind === "call" || input?.kind === "audit" ? input.kind : "message";

  // People never see the hidden field, so anything in it suggests a bot. A
  // browser can still fill it in by mistake, so the message is passed on,
  // marked, rather than dropped.
  const possibleSpam = Boolean(text(input?.hp_ref));

  const fieldErrors = Object.fromEntries(
    Object.entries({
      name: checkName(name),
      email: checkEmail(email),
      company: checkCompany(company),
      site: checkSite(site),
      topic: topic && !TOPICS.includes(topic) ? "Choose one of the options." : undefined,
      message: checkMessage(message),
    }).filter(([, error]) => error),
  );
  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, message: "Check the highlighted fields, then try again.", fieldErrors };
  }

<<<<<<< HEAD
  const address = senderAddress(await headers());
  const limited = overLimit([`ip:${address}`, `email:${email.toLowerCase()}`]);
  if (limited) return { ok: false, message: limited };

  if (possibleSpam) console.warn("[contact form] the hidden spam-check field was filled in, so this message is marked as possible spam.");
  const heading = `${possibleSpam ? "Possible spam: " : ""}${HEADING[kind]} from the ${siteConfig.name} website`;
=======
  // An IP address is at most 45 characters. Longer values are made up.
  const address = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim().slice(0, 45) || "unknown";
  const limited = overLimit(address);
  if (limited) return { ok: false, message: limited };
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830

  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) {
    if (process.env.NODE_ENV === "production") {
      return { ok: false, message: "We can't receive messages here at the moment." };
    }
    console.info("[contact form] CONTACT_WEBHOOK_URL is not set, so this message was not sent:", { kind, possibleSpam, name, email, company, site, topic, message });
    return { ok: true, printed: true };
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // `text` is what Slack and Teams show; the rest, unchanged, is for other tools.
      body: JSON.stringify({
<<<<<<< HEAD
        text: [
          heading,
          ...(possibleSpam ? ["(The form's hidden spam-check field was filled in. People don't normally see it, but a browser can fill it in by mistake.)"] : []),
          `From: ${oneLine(name)} (${plain(email)})${company ? `, ${oneLine(company)}` : ""}`,
          ...(site ? [`Website: ${oneLine(site)}`] : []),
          ...(topic ? [`About: ${oneLine(topic)}`] : []),
          "",
          plain(message),
        ].join("\n"),
        kind,
        possibleSpam,
=======
        text: `New message from the ${siteConfig.name} website\nFrom: ${oneLine(name)} (${plain(email)})${company ? `, ${oneLine(company)}` : ""}\n\n${plain(message)}`,
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
        name,
        email,
        company,
        site,
        topic,
        message,
        sentAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`The webhook answered ${res.status}`);
    return { ok: true };
  } catch (error) {
    // fetch's own errors can include the webhook address, which may contain a secret.
    const reason =
      error instanceof TypeError
        ? "couldn't connect. Check CONTACT_WEBHOOK_URL."
        : error instanceof Error
          ? error.message
          : "unknown error";
    console.error("[contact form] could not be delivered:", reason);
    return { ok: false, message: "We couldn't send your message. Please try again in a few minutes." };
  }
}
