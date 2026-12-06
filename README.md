# Business Data website

<<<<<<< HEAD
The marketing website for Vyomarg, a growth agency for international clients:
=======
The marketing website for the Business Data lead console. It explains the product, has a working demo, and lets people create an account.
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830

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

<<<<<<< HEAD
In development, forms print their messages in the terminal instead of sending them.
=======
| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the site locally and reloads as you edit |
| `npm run build` | Makes a production build |
| `npm run start` | Serves the production build on port 3400 |
| `npm run check` | Makes Next.js's type files, then checks types and lint. Run it before every deploy |

Don't run `dev` and `build` at the same time, because both write to `.next`.
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830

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

<<<<<<< HEAD
```ts
prices: {
  "lead-engine": { USD: 1500, GBP: 1200 },   // "From $1,500/month · Also £1,200"
  "website-launch": { USD: 3000 },             // "From $3,000"
  ...
}
```

A package with no USD price shows "Priced after a free call". (The numbers above are only an example of the format.)
=======
The form sends the details from the **visitor's browser** straight to `POST {API}/auth/register`. The API limits requests by address, so sending them all through this server would make every visitor share one limit. If the API is behind a hosting company's proxy, this also needs `FORWARDED_ALLOW_IPS` (see **Before launch**).

- **Allow this site on the API:** first make sure the API knows the console's address. Set `FRONTEND_BASE_URL`, or save it under **Admin → Email**. Then add this site's address to the end of `BACKEND_CORS_ORIGINS`, or browsers will block the form. If neither has the console's address (a localhost address doesn't count), the API's email links use the first public address in `BACKEND_CORS_ORIGINS`. If that's this site, password links won't work. For local work, add `http://localhost:3400`.
- **Same message for everyone:** the form ignores the API's `email_sent` value, because it shows whether an address already has an account.
- **If the API can't be reached:** the form keeps what was typed and links to the console's sign-up page.
- **No details in web addresses:** the button stays off until the page's scripts load, and the form uses POST. So the browser never puts what was typed in a web address. The contact form works the same way.

### Contact messages

The contact form sends a JSON POST to `CONTACT_WEBHOOK_URL`. Slack and Teams show its `text`. Other tools can use `name`, `email`, `company`, `message` and `sentAt`.

- **Safe for Slack:** in `text`, `&`, `<` and `>` are sent as `&amp;`, `&lt;` and `&gt;`, so a message can't alert a channel or hide where a link goes. Line breaks in a name or company become spaces. A tool that doesn't decode these may show `&lt;` instead of `<`.
- **The other fields are exactly what was typed.** If your tool shows them as formatted text, make them safe there.
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830

## Where things are

| Path | What it holds |
| --- | --- |
<<<<<<< HEAD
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
=======
| `src/app/` | The pages |
| `src/lib/site.ts` | Addresses, contact details, legal name and prices |
| `src/lib/content/` | The words: features, solutions, questions, menus and product screens |
| `src/lib/demo/` | The demo's invented companies, and the rules that choose a recommendation |
| `src/components/sections/` | Page sections. The `home/` folder has the ones used only on the home page |
| `src/components/demo/` | The live demo, rule explorer and cost calculator |
| `src/components/illustrations/` | The sky, planet, orbit diagram and small drawings |
| `src/components/motion/` | Things that appear as you scroll, the handwritten notes and the underlines |
| `src/app/brand.css` | The brand colours |
| `src/app/globals.css` | How the colours are used, type sizes, shadows and animation |
| `tools/screens/` | Scripts that take the product pictures |
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830

### Writing rules for new content

The copy follows a few strict rules, so the site stays true on the day it launches:

<<<<<<< HEAD
- State only what's true today. No invented clients, results, percentages, reviews, logos, awards, partner badges, team sizes, years in business or response times, and no guarantees.
- Name a platform only under the service that uses it (for example HubSpot, Zoho and Salesforce under Sales Growth).
- Only two timelines are fixed: Website Launch (4–6 weeks) and MVP (8–12 weeks). Everything else is "set in your proposal".
- Cold outreach always comes with consent and an opt-out. AI is described by what it does, with a person checking its work where mistakes would matter.
- Plain British English, no jargon in headlines, and never "cheap", "low-cost", "budget", "affordable" or "offshore".

## Before launch: what the owner needs to decide

**Details to fill in** (in `site.ts` or the environment):
=======
**Colours.** The seven brand colours are fixed steps in wider ranges in `brand.css`. The code names each range by its job (`night`, `brand`, `mist`, `gold`, `blush`, `spark`), not by its colour, so a new palette needs changes only in `brand.css`. Use the named colours, not raw hex values.

| Brand colour | Name in the code |
| --- | --- |
| Midnight Violet `#130B2E` | `night-950` |
| Logo Purple `#6B4B9F` | `brand-500` |
| Lavender `#AD9BE0` | `mist-400` |
| Lilac Mist `#EFEBFA` | `mist-100` |
| Amber `#F2B33D` | `gold-400` |
| Blush `#FDD0E2` | `blush-200` |
| Rose `#EC4E8A` | `spark-500` |

Only Logo Purple comes from the supplied artwork. The other six were chosen to go with it, because no palette file came with the logo. If you have an official palette, change the values in `brand.css`.

Don't put small white text on Rose: the contrast is too low. Use `spark-600` instead.

**Logo.** The logo is drawn in code from the supplied artwork, in `src/components/layout/`. It is always one colour: white on dark backgrounds, purple or Midnight Violet on light ones. The header and footer use a side-by-side version, with the words beside "bd", because the words in the stacked logo are too small to read at header size. Check that the owner is happy with it.
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830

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

<<<<<<< HEAD
- [ ] Real case studies with numbers, published with each client's permission ([src/lib/content/work.ts](src/lib/content/work.ts))
- [ ] Real testimonials, word for word, ideally linked to Upwork or Clutch reviews ([src/lib/content/testimonials.ts](src/lib/content/testimonials.ts))
- [ ] Whether client work may be shown in the portfolio (the terms currently give clients ownership and reserve no right to show their work). Portfolio items go in `portfolio` in [src/lib/content/work.ts](src/lib/content/work.ts) and appear on /work only once added
- [ ] Whether the home page keeps its "See our work" button while /work has no case studies yet (the page says honestly that they're on their way)
=======
**Movement.** There is no JavaScript animation library. The site uses its own CSS and `tw-animate-css`. Anything that appears on scroll can be hidden only while the page's scripts are working. If they fail, everything shows after 4 seconds. People who ask for reduced motion see everything straight away. The opening sections use only CSS, so they never wait for scripts.
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830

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

<<<<<<< HEAD
**Legal** (the four legal pages are drafts, marked as such, and kept out of search results):
=======
- **Data:** no verified or tested contacts, live or daily updates, official or government sources, or exclusive records. Don't claim that there are no duplicates, that a record always has a phone number, or how many companies the database covers.
- **Contact names:** "Owner" can be any contact from the imported list. Say "contact name".
- **Scores:** no AI, predictions or buying signals. Nothing visits a website to check it. Our own rules can't give a Loyaltyiz score above 80 or recommend Digital Mktg. Those come only from lists that arrive with their own scores. Our rules also can't give an ERP score of 80 or more unless the list's name includes "corporate" or "industrial".
- **Search:** don't promise instant results, spelling correction, or filters for every city or industry. The filters need an exact match.
- **Working with leads:** no calling, WhatsApp, reminders, attachments or sales pipeline. No saved searches, alerts, team accounts, API, CRM connection or phone app. Contacts can't be revealed in bulk without downloading them.
- **Prices:** charge per **record**, not per contact or company. Say "at the current price". Don't promise refunds, free credits, volume discounts or GST invoices, or name payment methods. Don't say "forever": a record can be removed.
- **Security and privacy:** no two-step sign-in, single sign-on, CAPTCHA or account lockout. Don't claim certifications, full encryption, instant sign-out everywhere, complete logs or guaranteed uptime. Don't say that searches, notes or purchase history are private, or that masking hides everything.
- **Contacting people:** the product doesn't check Do Not Disturb lists or consent. Don't suggest that contacting people is automatically allowed.
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830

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

<<<<<<< HEAD
## Notes

- The share image is [public/og.png](public/og.png). It was rendered from the running site. If the headline or services change, render a new one.
- The booking calendar comes from another company, so it loads only when the visitor clicks "Show the calendar". Nothing is sent to that company before then.
- The forms' rate limit is kept in the server's memory, per address and per email. It slows down abuse but isn't a full defence: put the site behind a host or proxy with its own protection, and set `TRUSTED_PROXY_HOPS` to match it.
- A message that fills in the hidden spam-trap field is still delivered, marked "Possible spam:", so a real enquiry caught by a browser's autofill isn't lost.
=======
Take new ones when the console's design or a price changes. For a price change:

1. Change `PRICE` at the top of `tools/screens/mock-api.mjs`. The stand-in API works out every credit amount from it.
2. Take all the pictures again.
3. Update the numbers in their alt text in `src/lib/content/screens.ts`.
4. Remake the sharing image, `public/og.png`, because it shows a price too.

To run the scripts, use three terminals:

```bash
# 1. The stand-in API
node tools/screens/mock-api.mjs

# 2. The console, using the stand-in API (Git Bash, macOS or Linux)
cd ../waviator-bi-frontend
NEXT_PUBLIC_API_BASE_URL=http://localhost:8123/api/v1 npm run dev

# In PowerShell, replace the last line with:
#   $env:NEXT_PUBLIC_API_BASE_URL = "http://localhost:8123/api/v1"; npm run dev

# 3. The pictures (uses Chrome or Edge)
npm install --no-save playwright-core
node tools/screens/capture.mjs
```

Close the console afterwards, so it isn't left using the stand-in API.

- **The old name:** the script stops without changing anything while the console still says "Waviator". The current pictures came from a separate copy with the Business Data name, logo and colours, plus preset filters. The real console hasn't been changed.
- **One picture:** add, for example, `--only=leads`. The names are the steps in the `screens` list in `capture.mjs`, not the picture names. For example, `export` takes both `select` and `export`, and `phone` takes both phone pictures. An unknown name stops the script.
- **Close-ups:** these are parts of the pictures, with positions in `screens.ts`. If the console's layout changes, check them.
- **What must stay out:** notes on a record and "Search trends" show what other customers typed. If Search trends would appear in the analytics picture, or the section with notes in the lead picture, the script reports an error, skips that picture and goes on. In the locked-record picture, it blanks those sections instead.
- **Invented data:** `sample-data.mjs` copies the API's scoring and masking rules, so update it if those change. The website demo has its own copy of the data and rules in `src/lib/demo`. Keep the two in step. The API's extra Confidence points for a record found in more than one list are never switched on, so neither copy has them.
- **Sample numbers:** unlocked records show +91 98765 43210, and +91 00000 00000 for a second number. The first number at Zenvaara Tiles & Sanitary shows as flagged, to match the sample activity.

The sharing image is `public/og.png` (1200 × 630). If the headline or look of the home page changes, replace it.

## Before launch

**Set up**

- [ ] Rebrand the console, emails and payment window as Business Data, then take new pictures. Until then, people who sign up will see "Waviator BI".
- [ ] Set all the `NEXT_PUBLIC_` values, then rebuild.
- [ ] On the API, set `FRONTEND_BASE_URL` to the console's address, or save it under **Admin → Email**. Then add this site's address to the end of `BACKEND_CORS_ORIGINS`.
- [ ] Make sure the live API has `DEBUG=false`. It's on by default. While it's on, sign-up and password-reset replies can include the private link from the email, so anyone who knows an account's email address could take it over. To check, sign up on the live site with a new email address. In the browser's Network tab, make sure the reply doesn't contain `debug_set_password_token`.
- [ ] Check that the API sees each visitor's own address. Sign in to the console, then find your sign-in under **Admin → Activity & Audit**. If its IP isn't your own address, it's probably your host's proxy. Then set `FORWARDED_ALLOW_IPS` on the API to the proxy's address or network range. Otherwise, visitors share one limit of 10 sign-up and sign-in requests a minute, and the general limit of 100 requests a minute on each API route. Don't use `*`, because visitors could then fake their address.
- [ ] Test sign-up from start to finish on the live site, including the email. It needs working SMTP. Check that the link in the email opens the console.
- [ ] Set up Razorpay and its webhook, using the steps under **Admin → Payment Gateway**. Check that the webhook shows as Configured, then test a payment and make sure Razorpay's webhook message reaches the API. Without the webhook, someone who pays but closes the tab too soon won't get their credits automatically.
- [ ] Set `CONTACT_WEBHOOK_URL` or add contact details to `site.ts`. Until you do, nobody can contact you from the site, including people asking for their details to be removed.

**Fix in the API and console**

- [ ] Other customers' unlocks: make both export routes ignore `unlocked_by`, as the main search already does, and stop sending `user_id` with notes. Until then, customers can find out which records another account has unlocked.
- [ ] Downloads: make the console send only the ticked records, with `{ ...DEFAULT_FILTERS, ids }` in `leads-console.tsx`. Today it sends the search text too. When Typesense is on, a download from search results can then charge for a record but leave it out of the file.
- [ ] Direct imports and web addresses: make a web address count as having a website, then import those lists again. Until then, import them with the clean-up tool.
- [ ] Direct imports and placeholders: stop placeholders such as N/A being saved as phone numbers or contact names, then import those lists again. Until then, import them with the clean-up tool.

**Confirm**

- [ ] Prices: compare `pricing` in `site.ts`, and `PRICE` in `tools/screens/mock-api.mjs`, with **Admin → Credit Settings**.
- [ ] The no-expiry promise: the site says that credits don't expire.
- [ ] Loyaltyiz: who owns the name, and whether you can use it publicly.
- [ ] Data rights: that you can sell the records and the personal details in them.
- [ ] Removals: how you will remove a record and any copies of its details (import logs, archived uploads, activity logs, saved searches, the search index and cached results), and stop a later import from bringing it back. The app has no tool for this.

**Legal pages**

- [ ] Add the legal name and grievance officer to `site.ts`.
- [ ] Decide your refund policy, how long you keep information, and the missing terms.
- [ ] Get the privacy, terms and refunds pages reviewed. Then pass `draft={false}` to `LegalPage`, remove `noindex`, and add the pages to `src/app/sitemap.ts`.
- [ ] If notes or search trends stop being shared between customers, update "What other customers can see" on the privacy page.
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
