import { SpotTile } from "@/components/illustrations/spots";
import { companyLinks, featureLinks, productLinks, solutionLinks, type NavLink } from "@/lib/content/nav";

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
        product: productLinks.map(toItem),
        features: featureLinks.map(toItem),
        solutions: solutionLinks.map(toItem),
        company: companyLinks.map(toItem),
      }}
    />
  );
}
