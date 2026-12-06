"use client";

import { ArrowRight, Menu } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

import { BrandLogo } from "./Logo";
import type { MenuItem, SiteMenus } from "./nav-types";

const itemClass =
  "flex min-h-12 items-center gap-3 rounded-xl px-2 py-1.5 text-[0.9375rem] font-medium text-night-800 outline-none hover:bg-mist-100 focus-visible:ring-[3px] focus-visible:ring-ring/60 aria-[current=page]:bg-mist-100 aria-[current=page]:text-brand-800";

/**
 * The menu below the `lg` breakpoint: a full-height drawer with one section
 * open at a time, in the same order as the wide bar.
 */
export function MobileNav({ menus, onDark, pathname }: { menus: SiteMenus; onDark: boolean; pathname: string }) {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => setOpen(false), [pathname]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        {/* The negative margin lines the icon, not its tap area, up with the
            bar's padding, and leaves room for the logo and Book a call on phones. */}
        <Button
          variant="ghost"
          size="icon"
          className={cn("-mr-2 lg:hidden", onDark && "text-white hover:bg-white/10 hover:text-white")}
          aria-label="Open menu"
        >
          <Menu className="size-6" aria-hidden />
        </Button>
      </SheetTrigger>
      {/* In short windows (landscape phones, or zoomed in), the whole drawer
<<<<<<< HEAD
          scrolls, so the links get more than a sliver and the buttons stay reachable. */}
=======
          scrolls, so the links get more than a sliver and both buttons stay reachable. */}
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
      <SheetContent
        side="right"
        className="w-full gap-0 bg-mist-50 p-0 sm:max-w-md [@media(max-height:32rem)]:overflow-y-auto"
      >
        <div className="flex h-16 shrink-0 items-center border-b border-mist-200 px-5 text-night-950">
<<<<<<< HEAD
          {/* The Home item of the menu. */}
          <SheetClose asChild>
            <Link
              href="/"
              aria-label={`${siteConfig.name} home`}
              aria-current={pathname === "/" ? "page" : undefined}
              className="inline-flex shrink-0 items-center rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60"
            >
              <BrandLogo title="" className="h-10" />
            </Link>
          </SheetClose>
=======
          <BrandLogo variant="horizontal" title="" className="h-8" />
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
        </div>
        <nav
<<<<<<< HEAD
          aria-label="Main"
          className="flex-1 overflow-y-auto px-5 py-2 [@media(max-height:32rem)]:flex-none [@media(max-height:32rem)]:overflow-visible"
        >
          {/* Our Work and Insights are links of their own, as in the wide bar. */}
          <Accordion type="single" collapsible>
            <Section label="Services" items={menus.services} overview={menus.overviews.services} pathname={pathname} />
            <Section label="Solutions" items={menus.solutions} overview={menus.overviews.solutions} pathname={pathname} />
            <Section
              label="Industries"
              items={menus.industries}
              overview={menus.overviews.industries}
              pathname={pathname}
            />
            {menus.top.slice(0, 1).map((item) => (
              <TopLink key={item.href} item={item} pathname={pathname} />
            ))}
            <Section label="About" items={menus.company} pathname={pathname} />
            {menus.top.slice(1).map((item) => (
              <TopLink key={item.href} item={item} pathname={pathname} />
            ))}
          </Accordion>
=======
          aria-label="Mobile"
          className="flex-1 overflow-y-auto px-5 py-2 [@media(max-height:32rem)]:flex-none [@media(max-height:32rem)]:overflow-visible"
        >
          <Accordion type="single" collapsible>
            {sections.map((section) => (
              <AccordionItem key={section.label} value={section.label}>
                <AccordionTrigger className="py-4 text-lg">{section.label}</AccordionTrigger>
                {/* The padding leaves room for the links' focus ring, which the section would cut off. */}
                <AccordionContent className="px-1.5 pt-1.5 pb-4">
                  <ul className="grid gap-0.5">
                    {section.items.map((item) => (
                      <li key={item.href}>
                        <SheetClose asChild>
                          <Link
                            href={item.href}
                            aria-current={pathname === item.href ? "page" : undefined}
                            className="flex min-h-12 items-center gap-3 rounded-xl px-2 py-1.5 text-[0.9375rem] font-medium text-night-800 outline-none hover:bg-mist-100 focus-visible:ring-[3px] focus-visible:ring-ring/60 aria-[current=page]:bg-mist-100 aria-[current=page]:text-brand-800"
                          >
                            <span className="shrink-0">{item.icon}</span>
                            {item.title}
                          </Link>
                        </SheetClose>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          {/* A link of its own, as in the wide menu: it's one of the first things people look for. */}
          <SheetClose asChild>
            <Link
              href="/pricing"
              aria-current={pathname === "/pricing" ? "page" : undefined}
              className="flex items-center justify-between rounded-md border-t border-mist-200 py-4 text-lg font-semibold text-night-950 outline-none hover:text-brand-700 focus-visible:ring-[3px] focus-visible:ring-ring/60 aria-[current=page]:text-brand-700"
            >
              Pricing
              <span className="grid size-7 place-items-center rounded-full bg-mist-100 text-night-800">
                <ArrowRight className="size-4" aria-hidden />
              </span>
            </Link>
          </SheetClose>
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
        </nav>
        <div className="grid shrink-0 gap-2 border-t border-mist-200 bg-white p-5">
          <SheetClose asChild>
            <Button asChild size="lg">
              <Link href={menus.book.href}>
                {menus.book.title} <ArrowRight aria-hidden />
              </Link>
            </Button>
          </SheetClose>
          <SheetClose asChild>
            <Button asChild size="lg" variant="outline">
              <Link href="/growth-audit">Free Growth Audit</Link>
            </Button>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}

/** One menu as an accordion section, with its overview page last. */
function Section({
  label,
  items,
  overview,
  pathname,
}: {
  label: string;
  items: MenuItem[];
  overview?: MenuItem;
  pathname: string;
}) {
  return (
    <AccordionItem value={label}>
      <AccordionTrigger className="py-4 text-lg">{label}</AccordionTrigger>
      {/* The padding leaves room for the links' focus ring, which the section would cut off. */}
      <AccordionContent className="px-1.5 pt-1.5 pb-4">
        <ul className="grid gap-0.5">
          {items.map((item) => (
            <li key={item.href}>
              <SheetClose asChild>
                <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} className={itemClass}>
                  <span className="shrink-0">{item.icon}</span>
                  {item.title}
                </Link>
              </SheetClose>
            </li>
          ))}
          {overview && (
            <li>
              <SheetClose asChild>
                <Link
                  href={overview.href}
                  aria-current={pathname === overview.href ? "page" : undefined}
                  className={cn(itemClass, "font-semibold text-brand-700")}
                >
                  {/* The size of the pictures above, so the titles line up. */}
                  <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-xl bg-mist-100">
                    <ArrowRight className="size-5" />
                  </span>
                  {overview.title}
                </Link>
              </SheetClose>
            </li>
          )}
        </ul>
      </AccordionContent>
    </AccordionItem>
  );
}

/** A link of its own between the sections, styled like a section heading. */
function TopLink({ item, pathname }: { item: MenuItem; pathname: string }) {
  return (
    <div className="border-b border-mist-200 last:border-b-0">
      <SheetClose asChild>
        <Link
          href={item.href}
          aria-current={pathname === item.href ? "page" : undefined}
          className="flex items-center justify-between rounded-md py-4 text-lg font-semibold text-night-950 outline-none hover:text-brand-700 focus-visible:ring-[3px] focus-visible:ring-ring/60 aria-[current=page]:text-brand-700"
        >
          {item.title}
          <span className="grid size-7 place-items-center rounded-full bg-mist-100 text-night-800">
            <ArrowRight className="size-4" aria-hidden />
          </span>
        </Link>
      </SheetClose>
    </div>
  );
}
