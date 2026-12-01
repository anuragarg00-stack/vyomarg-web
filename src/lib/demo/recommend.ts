/*
 * How the product turns four scores into one recommendation: the same
 * rules, in the same order, as recommend() in the backend's
 * app/services/scoring_service.py. The first rule that matches wins.
 * If that function changes, change this list with it.
 */

export type Scores = { erp: number; loyaltyiz: number; website: number; confidence: number };

export type Recommendation = "ERP System" | "Loyaltyiz" | "Website Dev" | "Digital Mktg" | "High Priority" | "Nurture";

export type RuleInput = Scores & {
  hasWebsite: boolean;
  /** Building materials, marble, stone, granite, furniture or electricals. */
  targetIndustry: boolean;
};

export const RULES: { when: string; result: Recommendation; test: (c: RuleInput) => boolean }[] = [
  {
    when: "Loyaltyiz is 85 or more, in a target industry",
    result: "Loyaltyiz",
    test: (c) => c.loyaltyiz >= 85 && c.targetIndustry,
  },
  { when: "ERP is 80 or more", result: "ERP System", test: (c) => c.erp >= 80 },
  { when: "Website is 85 or more, and there is no website", result: "Website Dev", test: (c) => c.website >= 85 && !c.hasWebsite },
  { when: "Website is 60 or more, and there is a website", result: "Digital Mktg", test: (c) => c.website >= 60 && c.hasWebsite },
  { when: "Loyaltyiz is 70 or more", result: "Loyaltyiz", test: (c) => c.loyaltyiz >= 70 },
  { when: "Confidence is 90 or more", result: "High Priority", test: (c) => c.confidence >= 90 },
  { when: "Anything else", result: "Nurture", test: () => true },
];

/** The position of the rule that decides, and what it recommends. */
export function recommend(input: RuleInput): { index: number; result: Recommendation } {
  const index = RULES.findIndex((rule) => rule.test(input));
  return { index, result: RULES[index]?.result ?? "Nurture" };
}

/** The industry words that count for the first rule: _RECOMMEND_LOYALTY_IND in the backend. */
const TARGET_WORDS = ["building material", "marble", "stone", "granite", "furniture", "electrical"];

export function isTargetIndustry(industry: string): boolean {
  const text = industry.toLowerCase();
  return TARGET_WORDS.some((word) => text.includes(word));
}
