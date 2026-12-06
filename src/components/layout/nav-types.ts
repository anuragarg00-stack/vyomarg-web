import type * as React from "react";

/** A menu link with its icon already rendered, so menus can be built on the server. */
export type MenuItem = {
  title: string;
  href: string;
  description?: string;
  icon?: React.ReactNode;
};

export type SiteMenus = {
  services: MenuItem[];
  solutions: MenuItem[];
  industries: MenuItem[];
  company: MenuItem[];
  /** Each menu's overview page ("All services"), linked after its own pages. */
  overviews: { services: MenuItem; solutions: MenuItem; industries: MenuItem };
  /** Links that sit in the bar on their own: Our Work and Insights. */
  top: MenuItem[];
  book: MenuItem;
};
