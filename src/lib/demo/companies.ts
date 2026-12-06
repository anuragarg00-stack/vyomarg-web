import type { Recommendation, Scores } from "./recommend";

/*
 * Invented companies for the interactive demos, the same ones that appear in
 * the product screens. Their scores and recommendations were produced by the
 * product's own scoring engine, as copied in tools/screens/sample-data.mjs, and
 * the masked values follow its masking rules. Keep the two in step. The scoring
 * point tables themselves are deliberately not published.
 */

export type DemoCompany = {
  name: string;
  type: string;
  industry: string;
  city: string;
  hasWebsite: boolean;
  /** Null when the record has no contact name. */
  owner: string | null;
  maskedOwner: string | null;
  maskedPhone: string;
  scores: Scores;
  recommended: Recommendation;
};

/** A well-known placeholder, shown when a demo contact is revealed. Masked, it reads +91 98XXX XXX10. */
export const DEMO_PHONE = "+91 98765 43210";

export const demoCompanies: DemoCompany[] = [
  {
    name: "Kshitija Precision Works",
    type: "Manufacturer",
    industry: "Manufacturing",
    city: "Pune",
    hasWebsite: true,
    owner: "Ananya Deshmukh",
    maskedOwner: "A***** D*******",
    maskedPhone: "+91 98XXX XXX10",
    scores: { erp: 100, loyaltyiz: 45, website: 0, confidence: 65 },
    recommended: "ERP System",
  },
  {
    name: "Pravaha Paints & Adhesives",
    type: "Manufacturer",
    industry: "Building Materials",
    city: "Mumbai",
    hasWebsite: true,
    owner: "Rohan Salvi",
    maskedOwner: "R**** S****",
    maskedPhone: "+91 98XXX XXX10",
    scores: { erp: 40, loyaltyiz: 80, website: 0, confidence: 25 },
    recommended: "Loyaltyiz",
  },
  {
    name: "Orvanta Furniture Works",
    type: "Manufacturer",
    industry: "Furniture & Furnishing",
    city: "Pune",
    hasWebsite: false,
    owner: "Meera Joglekar",
    maskedOwner: "M**** J*******",
    maskedPhone: "+91 98XXX XXX10",
    scores: { erp: 25, loyaltyiz: 60, website: 85, confidence: 25 },
    recommended: "Website Dev",
  },
  {
    name: "Zenvaara Tiles & Sanitary",
    type: "Dealer",
    industry: "Building Materials",
    city: "Mumbai",
    hasWebsite: true,
    owner: "Imran Shaikh",
    maskedOwner: "I**** S*****",
    maskedPhone: "+91 98XXX XXX10",
    scores: { erp: 15, loyaltyiz: 75, website: 0, confidence: 25 },
    recommended: "Loyaltyiz",
  },
  {
    name: "Meruvan Electricals Mfg",
    type: "Manufacturer",
    industry: "Electricals & Electronics",
    city: "Mumbai",
    hasWebsite: false,
    owner: "Kavita Nambiar",
    maskedOwner: "K***** N******",
    maskedPhone: "+91 98XXX XXX10",
    scores: { erp: 25, loyaltyiz: 60, website: 85, confidence: 25 },
    recommended: "Website Dev",
  },
  {
    name: "Suryavat Stone Exports",
    type: "Exporter",
    industry: "Marble / Stone / Granite",
    city: "Mumbai",
    hasWebsite: true,
    owner: "Devika Rathore",
    maskedOwner: "D***** R******",
    maskedPhone: "+91 98XXX XXX10",
    scores: { erp: 95, loyaltyiz: 50, website: 0, confidence: 65 },
    recommended: "ERP System",
  },
  {
    name: "Tarangini Interiors Studio",
    type: "Professional",
    industry: "Interior Design / Architecture",
    city: "Pune",
    hasWebsite: false,
    owner: "Neel Kamat",
    maskedOwner: "N*** K****",
    maskedPhone: "+91 98XXX XXX10",
    scores: { erp: 20, loyaltyiz: 30, website: 65, confidence: 100 },
    recommended: "High Priority",
  },
  {
    name: "Dhruvanta Forge Industries",
    type: "Manufacturer",
    industry: "Manufacturing",
    city: "Pune",
    hasWebsite: true,
    owner: null,
    maskedOwner: null,
    maskedPhone: "+91 98XXX XXX10",
    scores: { erp: 100, loyaltyiz: 30, website: 0, confidence: 40 },
    recommended: "ERP System",
  },
  {
    name: "Ashvattha Garments Pvt Ltd",
    type: "Corporate",
    industry: "Apparel & Garments",
    city: "Mumbai",
    hasWebsite: false,
    owner: "Farida Merchant",
    maskedOwner: "F***** M*******",
    maskedPhone: "+91 98XXX XXX10",
    scores: { erp: 30, loyaltyiz: 15, website: 95, confidence: 25 },
    recommended: "Website Dev",
  },
  {
    name: "Nilavarna Hardware Traders",
    type: "Dealer",
    industry: "Building Materials",
    city: "Pune",
    hasWebsite: false,
    owner: "Sanjay Bhosale",
    maskedOwner: "S***** B******",
    maskedPhone: "+91 98XXX XXX10",
    scores: { erp: 0, loyaltyiz: 65, website: 50, confidence: 25 },
    recommended: "Nurture",
  },
  {
    name: "Vihanga Logistics Agencies",
    type: "Dealer",
    industry: "Distribution / Logistics",
    city: "Mumbai",
    hasWebsite: true,
    owner: "Leena Fernandes",
    maskedOwner: "L**** F********",
    maskedPhone: "+91 98XXX XXX10",
    scores: { erp: 10, loyaltyiz: 30, website: 0, confidence: 40 },
    recommended: "Nurture",
  },
  {
    name: "Arunodaya Constructions",
    type: "Proprietorship",
    industry: "Construction / Contractors",
    city: "Pune",
    hasWebsite: false,
    owner: "Vikram Chavan",
    maskedOwner: "V***** C*****",
    maskedPhone: "+91 98XXX XXX10",
    scores: { erp: 0, loyaltyiz: 0, website: 50, confidence: 40 },
    recommended: "Nurture",
  },
];
