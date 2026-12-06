import type { Solution, SolutionSlug } from "./types";

import moreLeads from "./solutions/more-leads";
import stalledSales from "./solutions/stalled-sales";
import websiteConversion from "./solutions/website-conversion";
import adSpend from "./solutions/ad-spend";
import buildSoftware from "./solutions/build-software";
import useAi from "./solutions/use-ai";
import teamWithoutHiring from "./solutions/team-without-hiring";

/** Every pain point, in the plan's order. */
export const solutions: Solution[] = [moreLeads, stalledSales, websiteConversion, adSpend, buildSoftware, useAi, teamWithoutHiring];

export function getSolution(slug: string): Solution | undefined {
  return solutions.find((item) => item.slug === slug);
}

export function solutionBySlug(slug: SolutionSlug): Solution {
  const found = getSolution(slug);
  if (!found) throw new Error(`No solution called ${slug}`);
  return found;
}
