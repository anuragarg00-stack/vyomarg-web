import type { Industry } from "./types";

import saasTech from "./industries/saas-tech";
import ecommerceD2C from "./industries/ecommerce-d2c";
import professionalServices from "./industries/professional-services";
import realEstate from "./industries/real-estate";
import healthcareClinics from "./industries/healthcare-clinics";
import manufacturingB2B from "./industries/manufacturing-b2b";

/** The sectors we serve, in the plan's order. */
export const industries: Industry[] = [saasTech, ecommerceD2C, professionalServices, realEstate, healthcareClinics, manufacturingB2B];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((item) => item.slug === slug);
}
