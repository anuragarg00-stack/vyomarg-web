/*
 * A stand-in for the backend, used only to take product screens. It serves the
 * invented companies in sample-data.mjs. It has no database and stores nothing.
 *
 *   node tools/screens/mock-api.mjs
 *
 * GET /__role?r=user&balance=2&more=1 resets it: who is signed in, how many
 * credits they have, and whether to include the extra companies.
 */
import http from "node:http";
import { companies, moreCompanies, PHONE, maskPhone, maskEmail, maskText, maskSite } from "./sample-data.mjs";

const PORT = 8123;
let role = "user";
let balance = 420;
let more = false;
const START_UNLOCKED = [0, 3, 5];
let unlocked = new Set(START_UNLOCKED.map((i) => companies[i].id));
const iso = (daysAgo, h = 11, m = 20) => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  d.setHours(h, m, 0, 0);
  return d.toISOString();
};
const day = (daysAgo) => iso(daysAgo).slice(0, 10);

const me = () => ({
  id: "u1",
  email: role === "admin" ? "admin@vyomarg.example" : "ishaan@northlight.example",
  full_name: role === "admin" ? "Site Admin" : "Ishaan Varma",
  phone: null,
  company_name: "Northlight Systems",
  is_active: true,
  is_email_verified: true,
  role: { id: "r", name: role, description: null },
  last_login: iso(0),
  created_at: iso(60),
  credits: role === "admin" ? 0 : balance,
  is_metered: role === "user",
});

function summary(c) {
  const open = role !== "user" || unlocked.has(c.id);
  const contacts = Array.from({ length: c.phones }, (_, i) => ({
    id: `${c.id}-p${i}`,
    phone: open ? PHONE : maskPhone(i ? "+91 90046 71128" : "+91 98220 41635"),
    is_primary: i === 0,
    label: null,
    flagged: false,
  }));
  return {
    id: c.id,
    company_code: c.code,
    name: c.name,
    owner_name: c.owner ? (open ? c.owner : maskText(c.owner)) : null,
    type: c.type,
    industry: c.industry,
    city: c.city,
    state: c.state,
    country: "India",
    has_website: !!c.website,
    website: c.website ? (open ? c.website : maskSite(c.website)) : null,
    source_sheet: c.sheet,
    updated_at: iso(4),
    contacts: open ? contacts.slice(0, 1) : contacts,
    emails: [{ id: `${c.id}-e`, email: open ? c.email : maskEmail(c.email), is_primary: true }],
    score: {
      erp_score: c.s.erp,
      loyalty_score: c.s.loy,
      website_score: c.s.web,
      confidence_score: c.s.conf,
      recommended_product: c.s.rec,
      score_version: "rule-v2",
      computed_at: iso(4),
    },
    masked: !open,
    is_unlocked: open,
  };
}

function detail(c) {
  const s = summary(c);
  return {
    ...s,
    addresses: [
      {
        id: "a",
        line1: s.masked ? maskText(c.addr[0]) : c.addr[0],
        line2: null,
        city: c.city,
        state: c.state,
        pincode: s.masked ? "XXXXXX" : c.addr[1],
        country: "India",
      },
    ],
    tags: [],
    notes: [],
    activities: [],
    created_at: iso(40),
    my_feedback: s.masked
      ? []
      : [{ id: "f1", category: "connected", phone: PHONE, comment: "Reached the right person.", status: "resolved", admin_note: "Thanks, marked as reachable.", created_at: iso(2, 12, 40), resolved_at: iso(1) }],
  };
}

const SORT = { name: (c) => c.name, erp: (c) => c.s.erp, loyalty: (c) => c.s.loy, website: (c) => c.s.web, confidence: (c) => c.s.conf };
function search(f, pool, inflate) {
  let list = pool.filter(
    (c) =>
      (!f.q || `${c.name} ${c.industry} ${c.city}`.toLowerCase().includes(f.q.toLowerCase())) &&
      (!f.industry || c.industry === f.industry) &&
      (!f.city || c.city === f.city) &&
      (!f.types?.length || f.types.includes(c.type)) &&
      (f.has_website == null || !!c.website === f.has_website) &&
      c.s.erp >= (f.erp_min || 0) &&
      c.s.loy >= (f.loyalty_min || 0) &&
      c.s.web >= (f.website_min || 0) &&
      c.s.conf >= (f.confidence_min || 0),
  );
  const key = SORT[f.sort_by];
  if (key) list = [...list].sort((a, b) => (key(a) > key(b) ? 1 : -1) * (f.sort_dir === "asc" ? 1 : -1));
  const size = f.page_size || 10;
  const total = inflate ? Math.max(list.length, Math.round((list.length / pool.length) * 1284)) : list.length;
  return {
    items: list.slice(0, size).map(summary),
    total,
    page: 1,
    page_size: size,
    total_pages: Math.max(1, Math.ceil(total / size)),
    facets: {},
    took_ms: null,
    source: "postgres",
  };
}

const count = (key) => {
  const m = {};
  for (const c of companies) m[key(c)] = (m[key(c)] || 0) + 1;
  return Object.entries(m).map(([label, v]) => ({ label, value: v * 107 })).sort((a, b) => b.value - a.value);
};
const BANDS = [["0-24", 0, 24], ["25-44", 25, 44], ["45-59", 45, 59], ["60-74", 60, 74], ["75-89", 75, 89], ["90-100", 90, 100]];
const avg = (k) => Math.round(companies.reduce((a, c) => a + c.s[k], 0) / companies.length);
const analytics = () => ({
  industry_distribution: count((c) => c.industry),
  state_distribution: [
    { label: "Maharashtra", value: 1284 },
    { label: "Gujarat", value: 910 },
    { label: "Karnataka", value: 640 },
    { label: "Tamil Nadu", value: 520 },
    { label: "Delhi", value: 410 },
    { label: "Rajasthan", value: 330 },
    { label: "Punjab", value: 260 },
  ],
  opportunity_breakdown: count((c) => c.s.rec),
  monthly_imports: ["2026-07", "2026-08", "2026-09", "2026-10", "2026-11"].map((label, i) => ({ label, value: [2, 4, 3, 5, 4][i] })),
  search_trends: [
    { label: "furniture", value: 38 },
    { label: "forge pune", value: 31 },
    { label: "tiles", value: 27 },
    { label: "garments", value: 22 },
    { label: "stone exports", value: 17 },
  ],
  company_type_distribution: count((c) => c.type),
  city_distribution: count((c) => c.city),
  score_bands: BANDS.map(([band, lo, hi]) => {
    const n = (k) => companies.filter((c) => c.s[k] >= lo && c.s[k] <= hi).length * 107;
    return { band, erp: n("erp"), loyalty: n("loy"), website: n("web"), confidence: n("conf") };
  }),
  average_scores: [
    { label: "ERP", value: avg("erp") },
    { label: "Loyaltyiz", value: avg("loy") },
    { label: "Website", value: avg("web") },
    { label: "Confidence", value: avg("conf") },
  ],
});

const VIEWS = [4, 0, 7, 5, 9, 6, 0, 8, 11, 7, 12, 9, 3, 10, 14, 8, 0, 12, 15, 9, 13, 11, 5, 16, 12, 18, 10, 14, 19, 12];
const DOWNS = [0, 5, 0, 8, 4, 0, 0, 10, 6, 0, 9, 0, 0, 12, 5, 8, 0, 0, 14, 6, 0, 10, 0, 12, 8, 0, 15, 6, 10, 8];
const usage = (n) =>
  Array.from({ length: n }, (_, i) => {
    const k = (VIEWS.length - n + i + VIEWS.length * 3) % VIEWS.length;
    return { date: day(n - 1 - i), views: VIEWS[k], downloads: DOWNS[k], credits: VIEWS[k] + DOWNS[k] };
  });
const V = VIEWS.reduce((a, b) => a + b, 0);
const D = DOWNS.reduce((a, b) => a + b, 0);

const routes = {
  "POST /auth/refresh": () => ({ access_token: "demo", expires_in: 900 }),
  "GET /auth/me": me,
  "POST /auth/logout": () => ({ message: "ok" }),
  "POST /search/companies": (b) => search(b, more ? moreCompanies : companies, true),
  "POST /search/purchased": (b) => search({ ...b, state: undefined }, companies.filter((c) => unlocked.has(c.id)), false),
  "GET /credits/balance": () => ({ balance, credits_per_view: 1, credits_per_download: 1, credits_per_inr: 1, min_recharge_inr: 100, max_recharge_inr: 500000 }),
  "GET /credits/summary": () => ({ balance, total_purchased: V + D + balance, total_consumed: V + D, records_unlocked: V + D, records_viewed: V, records_downloaded: D, recharge_count: 2, total_spent_inr: V + D + balance }),
  "GET /credits/usage-trend": (_b, q) => ({ days: usage(Number(q.get("days") || 30)), by_type: [{ label: "purchase", value: V + D + balance }, { label: "view", value: V }, { label: "download", value: D }] }),
  "GET /credits/activity": () => [
    { id: "1", action: "record_view", description: "Viewed 1 record", record_count: 1, credits_delta: -1, created_at: iso(0, 10, 42) },
    { id: "2", action: "record_download", description: "Downloaded 8 records", record_count: 8, credits_delta: -8, created_at: iso(0, 9, 55) },
    { id: "3", action: "feedback_sent", description: `Connected — ${companies[0].name}`, record_count: 1, credits_delta: 0, created_at: iso(1, 17, 5) },
    { id: "4", action: "number_flagged", description: `Flagged ${PHONE} at ${companies[3].name} as not working`, record_count: 1, credits_delta: 0, created_at: iso(1, 15, 18) },
    { id: "5", action: "recharge_completed", description: "Added 500 credits (₹500.00)", record_count: 0, credits_delta: 500, created_at: iso(3, 12, 10) },
  ],
  "POST /credits/quote": (b) => {
    const ids = [...new Set(b.company_ids || [])];
    const already = ids.filter((i) => unlocked.has(i));
    const chargeable = ids.filter((i) => !unlocked.has(i));
    const affordable = chargeable.slice(0, balance);
    const deliverable = already.length + affordable.length;
    const sufficient = affordable.length === chargeable.length;
    const n = (v) => v.toLocaleString("en-US");
    const noun = (v) => (v === 1 ? "record" : "records");
    let status = "ok";
    let message;
    if (deliverable === 0 && ids.length) {
      status = "blocked";
      message = "You don't have enough credits to complete this action. Please recharge your account to continue.";
    } else if (!sufficient) {
      status = "partial";
      message = `You currently have ${n(balance)} credits remaining. You can only view or download ${n(deliverable)} ${noun(deliverable)}. Please recharge your account to access additional records.`;
    } else if (!chargeable.length) {
      message = "You already have access to these records. No credits will be used.";
    } else {
      message = `${n(chargeable.length)} credits will be used for ${n(chargeable.length)} new ${noun(chargeable.length)}.`;
    }
    return {
      action: b.action,
      status,
      balance,
      cost_per_record: 1,
      requested_count: ids.length,
      already_unlocked_count: already.length,
      chargeable_count: chargeable.length,
      affordable_count: affordable.length,
      deliverable_count: deliverable,
      credits_required: chargeable.length,
      credits_to_spend: affordable.length,
      affordable_ids: affordable,
      already_unlocked_ids: already,
      message,
    };
  },
  "POST /credits/unlock": (b) => {
    for (const i of b.company_ids) if (!unlocked.has(i)) { unlocked.add(i); balance -= 1; }
    return { ...routes["POST /credits/quote"](b), balance };
  },
  "GET /credits/history": () => {
    const rows = [
      ["view", -1, 1, "View of 1 record", 0, 10, 42],
      ["download", -8, 8, "Download of 8 records", 0, 9, 55],
      ["view", -1, 1, "View of 1 record", 1, 16, 20],
      ["download", -15, 15, "Download of 15 records", 2, 11, 5],
      ["view", -1, 1, "View of 1 record", 3, 15, 33],
      ["download", -30, 30, "Download of 30 records", 3, 12, 48],
      ["view", -1, 1, "View of 1 record", 4, 17, 12],
      ["download", -23, 23, "Download of 23 records", 5, 10, 48],
      ["purchase", 500, 0, "Recharge of ₹500.00", 6, 9, 30],
      ["download", -12, 12, "Download of 12 records", 6, 9, 12],
      ["view", -1, 1, "View of 1 record", 7, 14, 40],
      ["download", -40, 40, "Download of 40 records", 8, 11, 26],
    ];
    let after = balance;
    const items = rows.map(([tx_type, credits_delta, record_count, description, d, h, m], i) => {
      const row = { id: String(i), tx_type, credits_delta, balance_after: after, record_count, description, meta: null, created_at: iso(d, h, m) };
      after -= credits_delta;
      return row;
    });
    if (balance === 420 && items.some((r) => r.balance_after < 0)) throw new Error("sample history goes negative");
    return { items, total: 46, page: 1, page_size: 25, total_pages: 2 };
  },
  "GET /billing/config": () => ({ enabled: true, key_id: "rzp_test_demo", currency: "INR", credits_per_inr: 1, min_recharge_inr: 100, max_recharge_inr: 500000 }),
  "GET /dashboard/stats": () => ({ total_companies: 4354, total_contacts: 6120, with_website: 2180, without_website: 2174, high_erp_opportunities: 321, high_loyalty_opportunities: 0 }),
  "GET /analytics": analytics,
  "GET /admin/feedback": () => ({
    items: [
      { id: "1", category: "not_working", phone: maskPhone("+91 98220 41635"), comment: "Switched off, tried three times.", status: "open", admin_note: null, created_at: iso(0, 10, 5), resolved_at: null, user_id: "u", user_email: "ishaan@northlight.example", user_name: "Ishaan Varma", company_id: companies[4].id, company_name: companies[4].name, company_code: companies[4].code },
      { id: "2", category: "wrong_details", phone: null, comment: "Moved to a new unit last year.", status: "open", admin_note: null, created_at: iso(1, 15, 30), resolved_at: null, user_id: "u", user_email: "tara@meridian.example", user_name: "Tara Menon", company_id: companies[7].id, company_name: companies[7].name, company_code: companies[7].code },
      { id: "3", category: "connected", phone: PHONE, comment: "Reached the right person.", status: "resolved", admin_note: "Thanks, marked as reachable.", created_at: iso(2, 12, 40), resolved_at: iso(1), user_id: "u", user_email: "ishaan@northlight.example", user_name: "Ishaan Varma", company_id: companies[0].id, company_name: companies[0].name, company_code: companies[0].code },
    ],
    total: 3, page: 1, page_size: 25, total_pages: 1,
  }),
  "GET /admin/flagged-numbers": () => ({ items: [], total: 0, page: 1, page_size: 25, total_pages: 0 }),
};

http
  .createServer(async (req, res) => {
    const url = new URL(req.url, `http://localhost:${PORT}`);
    const origin = req.headers.origin || "*";
    const head = {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Credentials": "true",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
      "Access-Control-Allow-Methods": "GET,POST,PUT,PATCH,DELETE,OPTIONS",
      "Content-Type": "application/json",
    };
    if (req.method === "OPTIONS") return res.writeHead(204, head).end();
    if (url.pathname === "/__role") {
      role = url.searchParams.get("r") === "admin" ? "admin" : "user";
      balance = Number(url.searchParams.get("balance") || 420);
      more = url.searchParams.get("more") === "1";
      unlocked = new Set(START_UNLOCKED.map((i) => companies[i].id));
      return res.writeHead(200, head).end(JSON.stringify({ role }));
    }
    let body = "";
    for await (const chunk of req) body += chunk;
    const path = url.pathname.replace(/^\/api\/v1/, "");
    const m = path.match(/^\/companies\/([^/]+)$/);
    let out;
    try {
      if (m) out = detail(companies.find((c) => c.id === m[1]) || companies[0]);
      else {
        const h = routes[`${req.method} ${path}`];
        if (!h) {
          console.log("unmocked", req.method, path);
          return res.writeHead(404, head).end(JSON.stringify({ error: { code: "not_found", message: "Not mocked" } }));
        }
        out = h(body ? JSON.parse(body) : {}, url.searchParams);
      }
    } catch (e) {
      console.log("error", req.method, path, e.message);
      return res.writeHead(500, head).end("{}");
    }
    res.writeHead(200, head).end(JSON.stringify(out));
  })
  .listen(PORT, "127.0.0.1", () => console.log("mock api on", PORT));
