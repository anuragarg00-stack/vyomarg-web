import type { Service, ServiceSlug } from "./types";

import leadGeneration from "./services/lead-generation";
import digitalMarketing from "./services/digital-marketing";
import brandingCreative from "./services/branding-creative";
import salesGrowth from "./services/sales-growth";
import webAppDevelopment from "./services/web-app-development";
import aiAutomation from "./services/ai-automation";
import dedicatedTeams from "./services/dedicated-teams";

/** Every service, in the plan's order: the six pillars, then Dedicated Teams. */
export const services: Service[] = [leadGeneration, digitalMarketing, brandingCreative, salesGrowth, webAppDevelopment, aiAutomation, dedicatedTeams];

export function getService(slug: string): Service | undefined {
  return services.find((item) => item.slug === slug);
}

/** The six pillars, without the optional seventh (Dedicated Teams). */
export const pillars = services.filter((s) => s.slug !== "dedicated-teams");

/** One-word names for the services orbit when it is drawn small (phones). */
export const pillarShortName: Partial<Record<ServiceSlug, string>> = {
  "lead-generation": "Leads",
  "digital-marketing": "Marketing",
  "branding-creative": "Branding",
  "sales-growth": "Sales",
  "web-app-development": "Web & apps",
  "ai-automation": "AI",
};

/** A service that must exist. Content refers to services by slug. */
export function serviceBySlug(slug: ServiceSlug): Service {
  const found = getService(slug);
  if (!found) throw new Error(`No service called ${slug}`);
  return found;
}
