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
const recent = new Map<string, number[]>();

/**
 * A light brake on repeat sending. It lives in this server's memory and trusts
 * the address the proxy reports, so it slows down abuse rather than stopping it.
 */
function tooMany(key: string): boolean {
  const now = Date.now();
  for (const [k, times] of recent) {
    if (times.every((t) => now - t > WINDOW_MS)) recent.delete(k);
  }
  const times = (recent.get(key) ?? []).filter((t) => now - t <= WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(key, [...times, now]);
  return false;
}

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

  const address = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (tooMany(address)) {
    return { ok: false, message: "You've sent several messages. Wait a few minutes, then try again." };
  }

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
      // `text` is what Slack and Teams show; the rest is for other tools.
      body: JSON.stringify({
        text: `New message from the ${siteConfig.name} website\nFrom: ${name} <${email}>${company ? `, ${company}` : ""}\n\n${message}`,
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
    console.error("[contact form] could not be delivered:", error instanceof Error ? error.message : error);
    return { ok: false, message: "We couldn't send your message. Please try again in a few minutes." };
  }
}
