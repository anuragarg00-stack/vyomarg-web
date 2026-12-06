# Business Data website

The marketing website for the Business Data lead console. It explains the product, has a working demo, and lets people create an account.

It's a separate project from the console (`waviator-bi-frontend`) and the API (`waviator-bi-backend`). It doesn't change either one.

Built with Next.js 15, React 19, TypeScript and Tailwind CSS 4.

## Run it

You need Node 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3400
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the site locally and reloads as you edit |
| `npm run build` | Makes a production build |
| `npm run start` | Serves the production build on port 3400 |
| `npm run check` | Makes Next.js's type files, then checks types and lint. Run it before every deploy |

Don't run `dev` and `build` at the same time, because both write to `.next`.

Build the live site on Linux or macOS, for example on your hosting service. On Windows, this version of Next.js leaves out the font preloads, so pages show a temporary font for longer.

## Settings

Copy `.env.example` to `.env.local` and fill it in. `NEXT_PUBLIC_` values are read when the site is built, so **rebuild after changing one**. `CONTACT_WEBHOOK_URL` is read while the site runs, so a restart is enough.

| Setting | What it's for | If it's not set |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | This site's public address, used in the sitemap and when links are shared | `http://localhost:3400` |
| `NEXT_PUBLIC_APP_URL` | The console. "Sign in" goes here | `http://localhost:3000` |
| `NEXT_PUBLIC_API_BASE_URL` | The API that the sign-up form uses | `npm run dev` uses `http://localhost:8000/api/v1`. A production build shows a link to the console's sign-up page instead of the form |
| `CONTACT_WEBHOOK_URL` | Where contact messages go: any address that accepts a JSON POST, such as Slack, Teams, Zapier or your own | `npm run dev` prints messages in the terminal. In production, the form is hidden |

Everything else, including contact details, social links, the legal name and prices, is in [src/lib/site.ts](src/lib/site.ts). Anything left empty there is hidden, so the site never shows made-up details.

### How sign-up works

The form sends the details from the **visitor's browser** straight to `POST {API}/auth/register`. The API limits requests by address, so sending them all through this server would make every visitor share one limit. If the API is behind a hosting company's proxy, this also needs `FORWARDED_ALLOW_IPS` (see **Before launch**).

- **Allow this site on the API:** first make sure the API knows the console's address. Set `FRONTEND_BASE_URL`, or save it under **Admin → Email**. Then add this site's address to the end of `BACKEND_CORS_ORIGINS`, or browsers will block the form. If neither has the console's address (a localhost address doesn't count), the API's email links use the first public address in `BACKEND_CORS_ORIGINS`. If that's this site, password links won't work. For local work, add `http://localhost:3400`.
- **Same message for everyone:** the form ignores the API's `email_sent` value, because it shows whether an address already has an account.
- **If the API can't be reached:** the form keeps what was typed and links to the console's sign-up page.
- **No details in web addresses:** the button stays off until the page's scripts load, and the form uses POST. So the browser never puts what was typed in a web address. The contact form works the same way.

### Contact messages

The contact form sends a JSON POST to `CONTACT_WEBHOOK_URL`. Slack and Teams show its `text`. Other tools can use `name`, `email`, `company`, `message` and `sentAt`.

- **Safe for Slack:** in `text`, `&`, `<` and `>` are sent as `&amp;`, `&lt;` and `&gt;`, so a message can't alert a channel or hide where a link goes. Line breaks in a name or company become spaces. A tool that doesn't decode these may show `&lt;` instead of `<`.
- **The other fields are exactly what was typed.** If your tool shows them as formatted text, make them safe there.

## Where things are

| Path | What's there |
| --- | --- |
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

To add a feature or solution page, add an entry to `features.ts` or `solutions.ts`. Its page, menu links and sitemap entry appear automatically.

## Design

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

**Fonts.** Mona Sans for text and headings, Caveat for handwritten notes, and Outfit (the console's font) in demos and product examples. The site serves its own copies, so visitors' browsers don't contact a font service.

**Dark pages.** If a page opens with the night sky, add its path to `DARK_HERO_ROUTES` in `site.ts` so its menu text is light.

**Movement.** There is no JavaScript animation library. The site uses its own CSS and `tw-animate-css`. Anything that appears on scroll can be hidden only while the page's scripts are working. If they fail, everything shows after 4 seconds. People who ask for reduced motion see everything straight away. The opening sections use only CSS, so they never wait for scripts.

## What the product doesn't do

**Check this list before changing the words on the site.** Each claim was checked against the console and API code in November 2026. The list covers things a lead tool might be expected to have, and claims made on earlier sites. Don't add any of them unless the product changes.

- **Data:** no verified or tested contacts, live or daily updates, official or government sources, or exclusive records. Don't claim that there are no duplicates, that a record always has a phone number, or how many companies the database covers.
- **Contact names:** "Owner" can be any contact from the imported list. Say "contact name".
- **Scores:** no AI, predictions or buying signals. Nothing visits a website to check it. Our own rules can't give a Loyaltyiz score above 80 or recommend Digital Mktg. Those come only from lists that arrive with their own scores. Our rules also can't give an ERP score of 80 or more unless the list's name includes "corporate" or "industrial".
- **Search:** don't promise instant results, spelling correction, or filters for every city or industry. The filters need an exact match.
- **Working with leads:** no calling, WhatsApp, reminders, attachments or sales pipeline. No saved searches, alerts, team accounts, API, CRM connection or phone app. Contacts can't be revealed in bulk without downloading them.
- **Prices:** charge per **record**, not per contact or company. Say "at the current price". Don't promise refunds, free credits, volume discounts or GST invoices, or name payment methods. Don't say "forever": a record can be removed.
- **Security and privacy:** no two-step sign-in, single sign-on, CAPTCHA or account lockout. Don't claim certifications, full encryption, instant sign-out everywhere, complete logs or guaranteed uptime. Don't say that searches, notes or purchase history are private, or that masking hides everything.
- **Contacting people:** the product doesn't check Do Not Disturb lists or consent. Don't suggest that contacting people is automatically allowed.

## Product screens

The pictures in `src/assets/screens` show the real console with invented companies. The scripts use the console's own buttons and filters, with a stand-in API that has no database.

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
