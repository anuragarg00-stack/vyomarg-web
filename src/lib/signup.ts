import { siteConfig } from "./site";

export type SignupInput = { name: string; email: string; phone: string; company: string };

export type SignupResult =
  /** The API accepted the request. It says the same for new and existing addresses. */
  | { kind: "accepted" }
  /** We couldn't reach the API, or it failed. Offer the console's own sign-up page. */
  | { kind: "unavailable" }
  /** `field` names the form field the problem is in, when there is one. */
  | { kind: "error"; message: string; field?: "email" };

const TIMEOUT_MS = 30_000;

async function post(path: string, body: object): Promise<Response> {
  return fetch(`${siteConfig.apiBaseUrl}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
}

/**
 * Creates an account through the API, from the visitor's browser.
 *
 * The response body is ignored on purpose. Its `email_sent` value differs
 * between new and existing accounts, so showing anything based on it would let
 * people find out who has an account. It also doesn't mean an email was sent.
 *
 * When this fails, the form links to the console's sign-up page. That page can
 * prefill a name and email from its address, but we never put them there: web
 * addresses end up in browser history and server logs.
 */
export async function submitSignup(input: SignupInput): Promise<SignupResult> {
  let res: Response;
  try {
    res = await post("/auth/register", {
      email: input.email.trim(),
      full_name: input.name.trim(),
      phone: input.phone.trim() || undefined,
      company_name: input.company.trim() || undefined,
    });
  } catch {
    // Offline, blocked by CORS, or too slow.
    return { kind: "unavailable" };
  }

  if (res.ok) return { kind: "accepted" };
  if (res.status === 429) return { kind: "error", message: "Too many attempts. Wait a minute, then try again." };
  // The form checks the API's limits for the other fields first, so the email is what failed.
  if (res.status === 422) {
    return { kind: "error", field: "email", message: "Check your email address for a small mistake, such as an extra dot or comma. Then try again." };
  }
  return { kind: "unavailable" };
}

/** Asks for the set-password email again. Returns false when the request didn't get through. */
export async function resendLink(email: string): Promise<boolean> {
  try {
    return (await post("/auth/resend-invite", { email: email.trim() })).ok;
  } catch {
    return false;
  }
}
