# Vyomarg website

The marketing website for Vyomarg, a growth agency for international clients:

> We help businesses get more leads, more sales and better technology, from marketing to apps to AI.

It follows the plan "Vyomarg Website Plan — International Clients" (3 December 2026): pages organised around client problems, six service pillars plus Dedicated Teams, packages, industries and the Free Growth Audit as the main entry offer.

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4. Every page is built ahead of time except `/contact`.

## Run it

```bash
npm install
npm run dev      # http://localhost:3500
npm run check    # types and lint
npm run build && npm run start
```

In development, forms print their messages in the terminal instead of sending them.

Build the live site on Linux or macOS, for example on your hosting service. On Windows, this version of Next.js leaves out the font preloads, so pages show a temporary font for longer.

## Settings

Environment variables (set them where the site is built and where it runs):

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The public address, e.g. `https://vyomarg.com`. Used for canonical links, the sitemap and link previews. |
| `CONTACT_WEBHOOK_URL` | Where the forms send messages (Slack, Teams, Zapier, Make, n8n or any webhook that accepts JSON). **Set it before building**: the pages decide at build time whether to show a form. Without it, production pages say booking opens soon instead of showing a form that can't send. |
| `NEXT_PUBLIC_BOOKING_URL` | A Calendly or Cal.com link. When set, the booking sections offer the calendar (loaded only when the visitor opens it) instead of the request form. The security policy allows that site in a frame automatically. |
| `NEXT_PUBLIC_AUDIT_BOOKING_URL` | Optional. A separate Calendly or Cal.com event for the Free Growth Audit, so audit bookings arrive apart from general calls. Falls back to `NEXT_PUBLIC_BOOKING_URL`. |
| `NEXT_PUBLIC_GA_ID` | A Google Analytics ID. Empty means no analytics, no cookies and no cookie banner. When set, analytics loads only after the visitor agrees, and the footer shows "Cookie settings". |
| `TRUSTED_PROXY_HOPS` | How many proxies sit in front of the site (default 1). The form's rate limit reads the visitor's address from the entry those proxies added, so a visitor can't dodge it by sending a made-up address. On Vercel the platform's own header is used instead. |

Everything else the owner has to decide lives in [src/lib/site.ts](src/lib/site.ts): contact details, WhatsApp number, working hours, social and review profiles (Upwork, Clutch), legal name, privacy contact, trust badges, payment methods and package prices. **Empty values hide their line, button or section**, so the site never shows an invented detail. Fill a value in and it appears.

Prices are per package and per currency:

```ts
prices: {
  "lead-engine": { USD: 1500, GBP: 1200 },   // "From $1,500/month · Also £1,200"
  "website-launch": { USD: 3000 },             // "From $3,000"
  ...
}
```

A package with no USD price shows "Priced after a free call". (The numbers above are only an example of the format.)

## Where things are

| Path | What it holds |
| --- | --- |
| `src/lib/content/services/` | One file per service: problem, what's included, process, tools, deliverables, timeline, package, FAQs. |
| `src/lib/content/solutions/` | One file per pain point ("I'm not getting enough leads"): problem, causes, how we fix it, package, FAQs. |
| `src/lib/content/industries/` | One file per sector. |
| `src/lib/content/packages.ts` | The seven packages. Prices are in `site.ts`, not here. |
| `src/lib/content/faq.ts` | The FAQ page's groups and the home page's six questions. |
| `src/lib/content/process.ts` | The four steps, the three engagement models, "Why Vyomarg" and what we report on. |
| `src/lib/content/insights/` | Insights articles. Add a file and list it in `insights.ts`. |
| `src/lib/content/work.ts` | Case studies and portfolio items. **Empty until there are real ones**: /work says so honestly, and service pages leave the case-study section out. |
| `src/lib/content/testimonials.ts` | Testimonials. **Empty until there are real ones**; the home page section stays hidden meanwhile. |
| `src/app/` | The pages. Service, solution, industry and article pages are templates filled from the content files. |
| `src/app/actions/contact.ts` | The form handler: checks every field again on the server, limits repeat sending, and posts to the webhook. |
| `src/app/brand.css` | The colour palette (Prussian blue, royal blue, ice, clay, peach and flare). |

### Writing rules for new content

The copy follows a few strict rules, so the site stays true on the day it launches:

- State only what's true today. No invented clients, results, percentages, reviews, logos, awards, partner badges, team sizes, years in business or response times, and no guarantees.
- Name a platform only under the service that uses it (for example HubSpot, Zoho and Salesforce under Sales Growth).
- Only two timelines are fixed: Website Launch (4–6 weeks) and MVP (8–12 weeks). Everything else is "set in your proposal".
- Cold outreach always comes with consent and an opt-out. AI is described by what it does, with a person checking its work where mistakes would matter.
- Plain British English, no jargon in headlines, and never "cheap", "low-cost", "budget", "affordable" or "offshore".

## Before launch: what the owner needs to decide

**Details to fill in** (in `site.ts` or the environment):

- [ ] Starting price for each package, in USD (plus GBP, EUR or AUD if you want them shown)
- [ ] Whether Branding & Creative and Sales Growth get a starting price. The plan has no package for them, so their pages point to the Free Growth Audit ("Where to start")
- [ ] Booking link (Calendly or Cal.com), or the webhook for the request forms, or both. Optionally a separate event for the Free Growth Audit. Check the booking page is allowed to load inside the site
- [ ] The website's address (`NEXT_PUBLIC_SITE_URL`). Without it, a production build warns, and links in search results and previews point at localhost
- [ ] A professional email address, and a WhatsApp number and phone number if you want them shown
- [ ] Working hours, as you want them shown (for example "Monday to Friday, 8am to 6pm UK time"). The copy says your hours overlap the US, UK and Australia: confirm which US time zones
- [ ] Registered business name and address, and who answers privacy requests
- [ ] Payment methods you can actually take (Stripe, PayPal, Wise)
- [ ] Badges and profiles you genuinely hold (Upwork, Clutch, GoodFirms, Google Partner, Meta Partner), each with a link to the public proof
- [ ] Google Analytics ID, if you want analytics
- [ ] Two or three target countries to focus on first (the plan suggests, for example, the US, UK and UAE)

**Proof** (the plan's "Results" and "Testimonials" sections):

- [ ] Real case studies with numbers, published with each client's permission ([src/lib/content/work.ts](src/lib/content/work.ts))
- [ ] Real testimonials, word for word, ideally linked to Upwork or Clutch reviews ([src/lib/content/testimonials.ts](src/lib/content/testimonials.ts))
- [ ] Whether client work may be shown in the portfolio (the terms currently give clients ownership and reserve no right to show their work). Portfolio items go in `portfolio` in [src/lib/content/work.ts](src/lib/content/work.ts) and appear on /work only once added
- [ ] Whether the home page keeps its "See our work" button while /work has no case studies yet (the page says honestly that they're on their way)

**How you work** (the copy describes these; please confirm or correct them):

- [ ] What the Free Growth Audit covers. The site now says only: a free call where you look at how the client wins customers today (marketing and website, sales process, tools) and suggest where to start. Its contents come from one place, the audit's `includes` in [src/lib/content/packages.ts](src/lib/content/packages.ts)
- [ ] Whether you review the business before the audit call. The site no longer says so; add it back only if it's true
- [ ] What each monthly report shows (leads, meetings booked, cost per lead, spend)
- [ ] Ownership: the client owns all work and IP, including prospect lists, ad accounts and code, and it stays theirs if you stop working together. When does ownership pass (for example, on payment)?
- [ ] An NDA can be signed before a client shares details
- [ ] Ad spend: is it paid by the client on top of your fee? (No page says yet.)
- [ ] Branding and Creative plans video and content but doesn't film or produce it
- [ ] Dedicated Teams: hours, minimum term and start date are set in the proposal. Does the client meet the proposed person first? (The site doesn't promise it.)
- [ ] AI work: the client approves what data AI tools may use, and a person checks the AI's work where mistakes would matter. Healthcare: patient records are never given to AI tools without the clinic's approval.
- [ ] Healthcare and real estate ads are planned around the ad platforms' extra rules
- [ ] The story of the name (vyoma = sky, marg = path). The About page leaves it out until you set `nameMeaningConfirmed: true` in `site.ts`
- [ ] Which tools Lead Generation, Branding & Creative and Dedicated Teams really use. Their "Tools we use" sections stay hidden until named
- [ ] The six industries: the plan asks for the sectors where results can be shown, so trim any you can't back up
- [ ] Whether to add an "India Market Entry" page for foreign companies entering India (the plan suggests it as an optional niche offer)
- [ ] Whether to name law firms under Professional Services (left out because lawyers face their own marketing rules in some countries)

**Legal** (the four legal pages are drafts, marked as such, and kept out of search results):

- [ ] A lawyer's review of the privacy policy, cookie policy, terms and refund policy
- [ ] The legal bases, data retention periods, and the safeguards for handling data in India
- [ ] Which service receives the form messages, and which company hosts the site (and whether it keeps access logs)
- [ ] Governing law, jurisdiction, limits of liability, and the refund and cancellation policy itself
- [ ] Whether the services are for businesses only, and which applies if a proposal and the terms differ
- [ ] Whether you need a representative in the UK and in the EU (you're outside both and serve people there)
- [ ] A data processing agreement for client data you handle (CRM records, prospect lists, inboxes), which UK and EU clients will expect
- [ ] An NDA template and the intellectual-property clause, since the site offers both; how open-source code, licensed images and fonts, and tools you already had are treated
- [ ] A working way to reach you about privacy at launch (the legal pages send people to /contact, which needs the webhook or an email address)
- [ ] If you run cold outreach for Vyomarg itself, a privacy section for the people you contact (where their details came from)
- [ ] A legal check of the Insights article on cold email rules before it's published

Once the legal pages are final, set `draft={false}` on each and remove `noindex: true` from their metadata, then add them to [src/app/sitemap.ts](src/app/sitemap.ts).

## Notes

- The share image is [public/og.png](public/og.png). It was rendered from the running site. If the headline or services change, render a new one.
- The booking calendar comes from another company, so it loads only when the visitor clicks "Show the calendar". Nothing is sent to that company before then.
- The forms' rate limit is kept in the server's memory, per address and per email. It slows down abuse but isn't a full defence: put the site behind a host or proxy with its own protection, and set `TRUSTED_PROXY_HOPS` to match it.
- A message that fills in the hidden spam-trap field is still delivered, marked "Possible spam:", so a real enquiry caught by a browser's autofill isn't lost.
