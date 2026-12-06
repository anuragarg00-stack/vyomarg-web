/**
 * Whether the forms can deliver messages: CONTACT_WEBHOOK_URL is set, or this
 * is local development (where messages are printed instead). Static pages read
 * this when the site is built, so set the webhook before building.
 */
export function formsWork(): boolean {
  return Boolean(process.env.CONTACT_WEBHOOK_URL) || process.env.NODE_ENV === "development";
}
