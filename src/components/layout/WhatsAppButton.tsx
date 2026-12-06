import { MessageCircle } from "lucide-react";

import { whatsappUrl } from "@/lib/site";

/**
 * A round chat button in the corner, shown only when a WhatsApp number is set
 * in site.ts. It is a plain link: nothing loads from WhatsApp until it is used.
 */
export function WhatsAppButton() {
  const href = whatsappUrl("Hello, I found you on your website.");
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens a new tab)"
      className="fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full border-[3px] border-night-950 bg-gold-400 text-night-950 shadow-[3px_4px_0_var(--color-night-950)] transition-transform outline-none hover:-translate-y-0.5 focus-visible:ring-[4px] focus-visible:ring-brand-400 sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="size-6" aria-hidden />
    </a>
  );
}
