import type { Article } from "./types";

import growthAuditChecklist from "./insights/growth-audit-checklist";
import coldEmailRules from "./insights/cold-email-rules";
import choosingAnEngagementModel from "./insights/choosing-an-engagement-model";

/** Insights articles, newest first. */
export const insights: Article[] = [growthAuditChecklist, coldEmailRules, choosingAnEngagementModel];

export function getArticle(slug: string): Article | undefined {
  return insights.find((item) => item.slug === slug);
}
