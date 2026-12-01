# Vyomarg website

The marketing website for the Vyomarg lead console. It explains the product, has a working demo, and lets people create an account.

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
| `npm run check` | Checks types and lint. Run it before every deploy |

Don't run `dev` and `build` at the same time, because both write to `.next`.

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

The form sends the details from the **visitor's browser** straight to `POST {API}/auth/register`. The API limits requests by address, so sending them all through this server would make every visitor share one limit.

- **Allow this site on the API:** add its address to `BACKEND_CORS_ORIGINS`, or browsers will block the form. For local work, add `http://localhost:3400`.
- **Same message for everyone:** the form ignores the API's `email_sent` value, because it shows whether an address already has an account.
- **If the API can't be reached:** the form keeps what was typed and links to the console's sign-up page. It never puts personal details in a web address.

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
| `src/app/globals.css` | Colours, type sizes, shadows and animation |
| `tools/screens/` | Scripts that take the product pictures |

To add a feature or solution page, add an entry to `features.ts` or `solutions.ts`. Its page, menu links and sitemap entry appear automatically.

## Design

**Colours.** The seven brand colours are fixed steps in wider ranges in `globals.css`. Use the named colours, not raw hex values.

| Brand colour | Name in the code |
| --- | --- |
| Prussian Blue `#050A30` | `prussian-950` |
| Royal Blue `#366FE1` | `royal-500` |
| Baby Blue Ice `#95B3EF` | `ice-400` |
| Alice Blue `#EDF2FC` | `ice-100` |
| Sunlit Clay `#E5B769` | `clay-400` |
| Peach Fuzz `#FFD0BD` | `peach-200` |
| Hot Fuchsia `#FF324D` | `flare-500` |

Don't put small white text on Hot Fuchsia: the contrast is too low (3.6:1). Use `flare-600` instead.

**Fonts.** Mona Sans for text and headings, Caveat for handwritten notes, and Outfit (the console's font) in demos and product examples. The site serves its own copies, so visitors' browsers don't contact a font service.

**Dark pages.** If a page opens with the night sky, add its path to `DARK_HERO_ROUTES` in `site.ts` so its menu text is light.

**Movement.** There is no animation library. Anything that appears on scroll can be hidden only while the page's scripts are working. If they fail, everything shows after 4 seconds. People who ask for reduced motion see everything straight away. The opening sections use only CSS, so they never wait for scripts.

## What the product doesn't do

**Check this list before changing the words on the site.** Each claim was checked against the console and API code in November 2026. The list covers things a lead tool might be expected to have, and claims made on earlier sites. Don't add any of them unless the product changes.

- **Data:** no verified or tested contacts, live or daily updates, official or government sources, or exclusive records. Don't claim that there are no duplicates, that a record always has a phone number, or how many companies the database covers.
- **Contact names:** "Owner" can be any contact from the imported list. Say "contact name".
- **Scores:** no AI, predictions or buying signals. Nothing visits a website to check it. Our own rules can't give a Loyaltyiz score above 80 or recommend Digital Mktg. Those come only from lists that arrive with their own scores.
- **Search:** don't promise instant results, spelling correction, or filters for every city or industry. The filters need an exact match.
- **Working with leads:** no calling, WhatsApp, reminders, attachments or sales pipeline. No saved searches, alerts, team accounts, API, CRM connection or phone app. Contacts can't be revealed in bulk without downloading them.
- **Prices:** charge per **record**, not per contact or company. Say "at the current price". Don't promise refunds, free credits, volume discounts or GST invoices, or name payment methods. Don't say "forever": a record can be removed.
- **Security and privacy:** no two-step sign-in, single sign-on, CAPTCHA or account lockout. Don't claim certifications, full encryption, instant sign-out everywhere, complete logs or guaranteed uptime. Don't say that searches, notes or purchase history are private, or that masking hides everything.
- **Contacting people:** the product doesn't check Do Not Disturb lists or consent. Don't suggest that contacting people is automatically allowed.

## Product screens

The pictures in `src/assets/screens` show the real console with invented companies. The scripts use the console's own buttons and filters, with a stand-in API that has no database.

Take new ones when the console's design or the price per record changes. To run the scripts, use three terminals:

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

- **The old name:** the script stops without changing anything while the console still says "Waviator". The current pictures came from a separate copy with the Vyomarg name, logo and colours, plus preset filters. The real console hasn't been changed.
- **One picture:** add, for example, `--only=leads`.
- **Close-ups:** these are parts of the pictures, with positions in `screens.ts`. If the console's layout changes, check them.
- **What must stay out:** notes on a record and "Search trends" show what other customers typed. The script stops if it finds Search trends, or the section that contains notes, in its lead or analytics picture.
- **Invented data:** `sample-data.mjs` copies the API's scoring and masking rules, so update it if those change. The website demo has its own copy of the data and rules in `src/lib/demo`.

The sharing image is `public/og.png` (1200 × 630). If the headline or look of the home page changes, replace it.

## Before launch

**Set up**

- [ ] Rebrand the console, emails and payment window as Vyomarg, then take new pictures. Until then, people who sign up will see "Waviator BI".
- [ ] Set all the `NEXT_PUBLIC_` values, then rebuild.
- [ ] Add this site's address to the API's `BACKEND_CORS_ORIGINS`.
- [ ] Test sign-up from start to finish on the live site, including the email. It needs working SMTP.
- [ ] Set up Razorpay and test a payment.
- [ ] Set `CONTACT_WEBHOOK_URL` or add contact details to `site.ts`. Until you do, nobody can contact you from the site, including people asking for their details to be removed.

**Confirm**

- [ ] Prices: compare `pricing` in `site.ts` with **Admin → Credit Settings**.
- [ ] The no-expiry promise: the site says that credits don't expire.
- [ ] Loyaltyiz: who owns the name, and whether you can use it publicly.
- [ ] The name's meaning: the home and About pages say "vyoma" (sky) and "marg" (path). Check that this is right.
- [ ] Data rights: that you can sell the records and the personal details in them.
- [ ] Removals: how you will remove a record, and stop a later import from bringing it back. The app has no tool for this.

**Legal pages**

- [ ] Add the legal name and grievance officer to `site.ts`.
- [ ] Decide your refund policy, how long you keep information, and the missing terms.
- [ ] Get the privacy, terms and refunds pages reviewed. Then pass `draft={false}` to `LegalPage`, remove `noindex`, and add the pages to `src/app/sitemap.ts`.
- [ ] If notes or search trends stop being shared between customers, update "What other customers can see" on the privacy page.
#   v y o m a r g - w e b  
 