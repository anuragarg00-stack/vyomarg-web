/*
 * Invented companies for the product screens. Nothing here is real.
 *
 * Scores come from a port of the backend's app/services/scoring_service.py
 * (rule-v2), and masked values from a port of masking.py, so the screens show
 * only what the product itself would show. If either file changes, change this
 * one too. Contact details are placeholders: +91 98765 43210 (and +91 00000
 * 00000 for a second number), and web addresses on the reserved .example domain.
 *
 * Run this file on its own to print every company with its scores.
 */
import crypto from "node:crypto";

const T1 = ["building material", "paint", "adhesive", "tile", "bathware", "sanitary", "hardware"];
const T2 = ["electrical", "furniture", "interior", "marble", "stone", "granite"];
const CONSUMER = ["apparel", "garment", "fashion", "furniture", "electrical", "interior"];
const REC_LOY = ["building material", "marble", "stone", "granite", "furniture", "electrical"];
const kw = (t, words) => words.some((w) => (t || "").toLowerCase().includes(w));
const clamp = (v) => Math.max(0, Math.min(100, Math.round(v)));

export function score(d) {
  const src = (d.sheet || "").toLowerCase();
  let erp = 0;
  if (src.includes("corporate") || src.includes("industrial")) erp += 30;
  if (["Corporate", "Manufacturer"].includes(d.type)) erp += 25;
  if ((src.includes("manufactur") && src.includes("assoc")) || src.includes("association")) erp += 20;
  if (d.type === "Exporter") erp += 20;
  if (d.landline) erp += 10;
  if (d.website) erp += 10;
  if (d.phones >= 2) erp += 5;

  let loy = 0;
  if (kw(d.industry, T1)) loy += 35;
  else if (kw(d.industry, T2)) loy += 25;
  if (d.type === "Manufacturer") loy += 20;
  else if (["Dealer", "Distributor"].includes(d.type)) loy += 15;
  if (d.website) loy += 10;
  if (kw(src, [...T1, ...T2, "apparel", "garment", "manufactur", "dealer", "exporter"])) loy += 10;
  if (d.owner) loy += 5;
  if (["Retailer", "Proprietorship"].includes(d.type)) loy -= 10;

  let web = 0;
  if (!d.website) web += 40;
  if (["Manufacturer", "Corporate"].includes(d.type)) web += 20;
  if (kw(d.industry, CONSUMER)) web += 15;
  if (d.phones >= 1) web += 10;
  if (src.includes("2017") || src.includes("2018")) web += 10;
  if (d.website) web -= 40;

  let conf = 0;
  if (src.includes("assoc")) conf += 40;
  if (src.includes("business owner") || src.includes("owners db") || src.includes("owners database")) conf += 35;
  if (d.owner && d.phones >= 1 && d.address) conf += 25;
  // The backend also has +20 for a record found in more than one list
  // (cross_validated), but nothing ever switches it on, so it isn't copied here.
  if (src.includes("b2b") || src.trim().startsWith("business ")) conf += 15;
  if (d.phones === 0 && !d.owner) conf -= 20;

  [erp, loy, web, conf] = [erp, loy, web, conf].map(clamp);
  const target = kw(d.industry, REC_LOY);
  let rec = "Nurture";
  if (loy >= 85 && target) rec = "Loyaltyiz";
  else if (erp >= 80) rec = "ERP System";
  else if (web >= 85 && !d.website) rec = "Website Dev";
  else if (web >= 60 && d.website) rec = "Digital Mktg";
  else if (loy >= 70) rec = "Loyaltyiz";
  else if (conf >= 90) rec = "High Priority";
  return { erp, loy, web, conf, rec };
}

// name, type, industry, city, state, owner, phones, landline, hasSite, sheet
const ROWS = [
  ["Kshitija Precision Works", "Manufacturer", "Manufacturing", "Pune", "Maharashtra", "Ananya Deshmukh", 2, 1, 1, "Industrial Manufacturers Association"],
  ["Pravaha Paints & Adhesives", "Manufacturer", "Building Materials", "Mumbai", "Maharashtra", "Rohan Salvi", 2, 0, 1, "Building Material Manufacturers"],
  ["Orvanta Furniture Works", "Manufacturer", "Furniture & Furnishing", "Pune", "Maharashtra", "Meera Joglekar", 1, 0, 0, "Furniture Manufacturers"],
  ["Zenvaara Tiles & Sanitary", "Dealer", "Building Materials", "Mumbai", "Maharashtra", "Imran Shaikh", 2, 0, 1, "Building Material Dealers"],
  ["Meruvan Electricals Mfg", "Manufacturer", "Electricals & Electronics", "Mumbai", "Maharashtra", "Kavita Nambiar", 1, 0, 0, "Electricals"],
  ["Suryavat Stone Exports", "Exporter", "Marble / Stone / Granite", "Mumbai", "Maharashtra", "Devika Rathore", 2, 1, 1, "Industrial Exporters Association"],
  ["Tarangini Interiors Studio", "Professional", "Interior Design / Architecture", "Pune", "Maharashtra", "Neel Kamat", 1, 0, 0, "Business Owners Association Directory"],
  ["Dhruvanta Forge Industries", "Manufacturer", "Manufacturing", "Pune", "Maharashtra", "", 2, 1, 1, "Corporate Industrial Association"],
  ["Ashvattha Garments Pvt Ltd", "Corporate", "Apparel & Garments", "Mumbai", "Maharashtra", "Farida Merchant", 2, 0, 0, "Apparel 2018"],
  ["Nilavarna Hardware Traders", "Dealer", "Building Materials", "Pune", "Maharashtra", "Sanjay Bhosale", 1, 0, 0, "Hardware Dealers"],
  ["Vihanga Logistics Agencies", "Dealer", "Distribution / Logistics", "Mumbai", "Maharashtra", "Leena Fernandes", 1, 0, 1, "B2B Directory"],
  ["Arunodaya Constructions", "Proprietorship", "Construction / Contractors", "Pune", "Maharashtra", "Vikram Chavan", 1, 0, 0, "B2B Directory"],
];


// Extra companies for the solution pages' screens, so a filtered list still
// fills a page of ten. Same columns as ROWS, same scoring.
const EXTRA_ROWS = [
  ["Navyorita Paints Depot", "Dealer", "Building Materials", "Mumbai", "Maharashtra", "Harshada Kelkar", 1, 0, 1, "Paint Dealers"],
  ["Trivanthi Hardware House", "Dealer", "Building Materials", "Pune", "Maharashtra", "Omar Kazi", 2, 0, 1, "Hardware Dealers"],
  ["Omkrivaya Tiles Gallery", "Retailer", "Building Materials", "Pune", "Maharashtra", "Sunita Bapat", 1, 0, 0, "Tile Showrooms"],
  ["Saptavarni Bathware Mart", "Retailer", "Building Materials", "Mumbai", "Maharashtra", "Percy Daruwala", 2, 0, 1, "Bathware Showrooms"],
  ["Luminasthi Electricals", "Dealer", "Electricals & Electronics", "Pune", "Maharashtra", "Gauri Wagle", 1, 0, 0, "Electricals"],
  ["Girivanthi Marbles", "Dealer", "Marble / Stone / Granite", "Mumbai", "Maharashtra", "Yusuf Merchant", 2, 0, 1, "Marble Dealers"],
  ["Kashtavriya Furniture Mart", "Retailer", "Furniture & Furnishing", "Pune", "Maharashtra", "Tanvi Gokhale", 1, 0, 0, "Furniture Stores 2017"],
  ["Vastravriya Garments Store", "Retailer", "Apparel & Garments", "Mumbai", "Maharashtra", "Nilofer Ansari", 1, 0, 0, "Apparel 2018"],
  ["Pratishkava Cement Agencies", "Dealer", "Building Materials", "Mumbai", "Maharashtra", "Joseph Dsouza", 2, 0, 0, "Building Material Dealers"],
  ["Jalvantika Sanitary Works", "Manufacturer", "Building Materials", "Pune", "Maharashtra", "Radhika Sathe", 2, 0, 0, "Building Material Manufacturers"],
  ["Rangavedika Coatings", "Manufacturer", "Building Materials", "Mumbai", "Maharashtra", "Arvind Mhatre", 1, 0, 1, "Paint Manufacturers"],
  ["Dhatuvriya Alloys Pvt Ltd", "Corporate", "Manufacturing", "Pune", "Maharashtra", "Sameer Pathak", 2, 1, 1, "Corporate Directory"],
  ["Yantravatika Machines", "Manufacturer", "Manufacturing", "Pune", "Maharashtra", "Lata Phadke", 1, 0, 1, "Industrial Directory"],
  ["Setuvanthi Exports", "Exporter", "Apparel & Garments", "Mumbai", "Maharashtra", "Zubin Contractor", 2, 0, 1, "Exporters Association"],
  ["Meghavratika Systems Pvt Ltd", "Corporate", "IT / Technology", "Pune", "Maharashtra", "Isha Deodhar", 1, 0, 1, "Corporate Directory"],
  ["Shilpavarthi Interiors", "Professional", "Interior Design / Architecture", "Mumbai", "Maharashtra", "Kabir Sawant", 1, 0, 0, "Business Owners Directory"],
  ["Nirmavanthi Contractors", "Proprietorship", "Construction / Contractors", "Mumbai", "Maharashtra", "Asha Naik", 1, 0, 0, "B2B Directory"],
  ["Adhivasita Tiles Traders", "Dealer", "Building Materials", "Pune", "Maharashtra", "Faisal Inamdar", 1, 0, 0, "Tile Dealers"],
  ["Chitravriya Granite Traders", "Dealer", "Marble / Stone / Granite", "Pune", "Maharashtra", "Manjiri Oak", 2, 0, 0, "Granite Dealers"],
  ["Bhumivatika Cement Blocks", "Manufacturer", "Building Materials", "Mumbai", "Maharashtra", "Roshan Patil", 1, 0, 0, "Building Material Manufacturers"],
  ["Ishtavanika Timber Depot", "Dealer", "Building Materials", "Pune", "Maharashtra", "Prajakta Lele", 1, 0, 1, "Building Material Dealers"],
  ["Varnotsavi Paints Corner", "Retailer", "Building Materials", "Mumbai", "Maharashtra", "Dinesh Rane", 1, 0, 0, "Paint Showrooms"],
  ["Chakravanthi Gears", "Manufacturer", "Manufacturing", "Pune", "Maharashtra", "Swapnil Jagtap", 2, 1, 1, "Industrial Directory"],
  ["Lohavarnika Castings", "Manufacturer", "Manufacturing", "Pune", "Maharashtra", "Anjali Dixit", 1, 0, 0, "Foundry List"],
  ["Urjasthiva Pumps", "Manufacturer", "Manufacturing", "Pune", "Maharashtra", "Tushar Bendre", 2, 0, 1, "Industrial Directory"],
  ["Prakshapika Springs", "Manufacturer", "Manufacturing", "Pune", "Maharashtra", "Vidya Ranade", 1, 0, 0, "Auto Parts List"],
  ["Kshamavriya Packaging", "Corporate", "Manufacturing", "Pune", "Maharashtra", "Nikhil Mokashi", 1, 0, 1, "Packaging List"],
  ["Vayustrika Fans", "Manufacturer", "Manufacturing", "Pune", "Maharashtra", "Rehana Mulla", 1, 0, 0, "Fan Makers 2018"],
];

const slug = (n) => n.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "").slice(0, 18);
export const PHONE = "+91 98765 43210";
/** An unlocked record's second number. No Indian mobile number starts with 0. */
export const PHONE_2 = "+91 00000 00000";
const ADDR = { Pune: ["Plot 14, Industrial Estate", "411001"], Mumbai: ["Unit 7, Trade Centre", "400001"] };

const build = ([name, type, industry, city, state, owner, phones, landline, hasSite, sheet], i) => {
  const email = `hello@${slug(name)}.example`;
  const key = [name, city, owner, email].map((v) => String(v || "").toLowerCase().trim()).join("|");
  const code = "FC-" + crypto.createHash("sha1").update(key).digest("hex").slice(0, 12).toUpperCase();
  const website = hasSite ? `https://${slug(name)}.example` : null;
  const s = score({ type, industry, website, owner, phones, landline, sheet, address: true });
  return { id: `00000000-0000-4000-8000-${String(i + 1).padStart(12, "0")}`, code, name, type, industry, city, state, owner, phones, email, website, sheet, s, addr: ADDR[city] };
};

export const companies = ROWS.map(build);
export const moreCompanies = [...companies, ...EXTRA_ROWS.map((row, i) => build(row, companies.length + i))];

// ---- masking.py -------------------------------------------------------------
export function maskPhone(phone) {
  const cc = (phone.match(/^\+\d{1,3}/) || [""])[0];
  const body = phone.slice(cc.length);
  const total = (body.match(/\d/g) || []).length;
  let seen = 0;
  return cc + [...body].map((ch) => (/\d/.test(ch) ? (seen++ < 2 || seen > total - 2 ? ch : "X") : ch)).join("");
}
export const maskEmail = (e) => { const [l, d] = e.split("@"); return `${l.length <= 2 ? l.slice(0, 1) : l.slice(0, 2)}****@${d}`; };
export const maskText = (v) => v.split(" ").map((w) => (w.length <= 1 ? w : w[0] + "*".repeat(w.length - 1))).join(" ");
export const maskSite = (u) => { const m = u.match(/^(https?:\/\/)?([^/]+)/); const [h, ...r] = m[2].split("."); return (m[1] || "") + h[0] + "*".repeat(Math.max(h.length - 1, 3)) + "." + r.join("."); };

if (process.argv[1] && process.argv[1].endsWith("sample-data.mjs")) {
  for (const c of moreCompanies) console.log(c.code, c.name.padEnd(30), c.type.padEnd(14), `erp ${c.s.erp}`.padEnd(8), `loy ${c.s.loy}`.padEnd(7), `web ${c.s.web}`.padEnd(7), `conf ${c.s.conf}`.padEnd(9), c.s.rec);
  console.log(maskPhone(PHONE), maskPhone("9825144310"), maskEmail("john.doe@gmail.com"), maskText("Ramesh Patel"), maskSite("https://acme.co.in"));
}
