"use server";

import { headers } from "next/headers";

import { siteConfig } from "@/lib/site";
import { checkCompany, checkEmail, checkMessage, checkName } from "@/lib/validation";

export type ContactInput = {
  name: string;
  email: string;
  company: string;
  message: string;
  /** A field people never see. Anything in it means a bot filled in the form. */
  website: string;
};

export type ContactResult =
  | { ok: true; /** Printed in the terminal instead of sent. Development only. */ printed?: boolean }
  | { ok: false; message: string; fieldErrors?: Partial<Record<keyof ContactInput, string>> };

const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;
/** For all senders together, because a sender can make up a new address for each message. */
const MAX_FOR_EVERYONE = 60;
const recent = new Map<string, number[]>();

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
  const message = text(input?.message).trim();

  // Let bots think it worked.
  if (text(input?.website)) return { ok: true };

  const fieldErrors = Object.fromEntries(
    Object.entries({
      name: checkName(name),
      email: checkEmail(email),
      company: checkCompany(company),
      message: checkMessage(message),
    }).filter(([, error]) => error),
  );
  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, message: "Check the highlighted fields, then try again.", fieldErrors };
  }

  // An IP address is at most 45 characters. Longer values are made up.
  const address = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim().slice(0, 45) || "unknown";
  const limited = overLimit(address);
  if (limited) return { ok: false, message: limited };

  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) {
    if (process.env.NODE_ENV === "production") {
      return { ok: false, message: "We can't receive messages here at the moment." };
    }
    console.info("[contact form] CONTACT_WEBHOOK_URL is not set, so this message was not sent:", { name, email, company, message });
    return { ok: true, printed: true };
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // `text` is what Slack and Teams show; the rest, unchanged, is for other tools.
      body: JSON.stringify({
        text: `New message from the ${siteConfig.name} website\nFrom: ${oneLine(name)} (${plain(email)})${company ? `, ${oneLine(company)}` : ""}\n\n${plain(message)}`,
        name,
        email,
        company,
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
