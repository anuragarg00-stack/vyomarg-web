import { SpotTile } from "@/components/illustrations/spots";
import {
  bookLink,
  companyLinks,
  industryLinks,
  overviewLinks,
  serviceLinks,
  solutionLinks,
  topLinks,
  type NavLink,
} from "@/lib/content/nav";

import { HeaderBar } from "./HeaderBar";
import type { MenuItem } from "./nav-types";

function toItem({ icon: Icon, ...link }: NavLink): MenuItem {
  return { ...link, icon: Icon && <SpotTile icon={Icon} size="sm" /> };
}

/**
 * Builds the menus on the server, which keeps the page content out of the
 * browser bundle, and hands them to the interactive bar.
 */
export function SiteHeader() {
  return (
    <HeaderBar
      menus={{
        services: serviceLinks.map(toItem),
        solutions: solutionLinks.map(toItem),
        industries: industryLinks.map(toItem),
        company: companyLinks.map(toItem),
        overviews: {
          services: toItem(overviewLinks.services),
          solutions: toItem(overviewLinks.solutions),
          industries: toItem(overviewLinks.industries),
        },
        top: topLinks.map(toItem),
        book: toItem(bookLink),
      }}
    />
  );
}
