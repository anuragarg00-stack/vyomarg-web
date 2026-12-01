"use client";

import { ArrowRight, Menu } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { signInUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

import { VyomargLogo } from "./Logo";
import type { MenuItem, SiteMenus } from "./nav-types";

/** The menu below the `lg` breakpoint: a full-height drawer with one section open at a time. */
export function MobileNav({ menus, onDark, pathname }: { menus: SiteMenus; onDark: boolean; pathname: string }) {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => setOpen(false), [pathname]);

  const sections: { label: string; items: MenuItem[] }[] = [
    { label: "Product", items: menus.product },
    { label: "Features", items: menus.features },
    { label: "Who it's for", items: menus.solutions },
    { label: "Company", items: menus.company },
  ];

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={cn("lg:hidden", onDark && "text-white hover:bg-white/10 hover:text-white")}
          aria-label="Open menu"
        >
          <Menu className="size-6" aria-hidden />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full gap-0 bg-ice-50 p-0 sm:max-w-md">
        <div className="flex h-16 shrink-0 items-center border-b border-ice-200 px-5 text-prussian-950">
          <VyomargLogo title="" className="h-11" />
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
        </div>
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-2">
          <Accordion type="single" collapsible>
            {sections.map((section) => (
              <AccordionItem key={section.label} value={section.label}>
                <AccordionTrigger className="py-4 text-lg">{section.label}</AccordionTrigger>
                <AccordionContent className="pr-0 pb-4">
                  <ul className="grid gap-0.5">
                    {section.items.map((item) => (
                      <li key={item.href}>
                        <SheetClose asChild>
                          <Link
                            href={item.href}
                            aria-current={pathname === item.href ? "page" : undefined}
                            className="flex min-h-12 items-center gap-3 rounded-xl px-2 py-1.5 text-[0.9375rem] font-medium text-prussian-800 outline-none hover:bg-ice-100 focus-visible:ring-[3px] focus-visible:ring-ring/60 aria-[current=page]:bg-ice-100 aria-[current=page]:text-royal-800"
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
              className="flex items-center justify-between rounded-md border-t border-ice-200 py-4 text-lg font-semibold text-prussian-950 outline-none hover:text-royal-700 focus-visible:ring-[3px] focus-visible:ring-ring/60 aria-[current=page]:text-royal-700"
            >
              Pricing
              <span className="grid size-7 place-items-center rounded-full bg-ice-100 text-prussian-800">
                <ArrowRight className="size-4" aria-hidden />
              </span>
            </Link>
          </SheetClose>
        </nav>
        <div className="grid shrink-0 gap-2 border-t border-ice-200 bg-white p-5">
          <SheetClose asChild>
            <Button asChild size="lg">
              <Link href="/signup">
                Start free <ArrowRight aria-hidden />
              </Link>
            </Button>
          </SheetClose>
          <Button asChild size="lg" variant="outline">
            <a href={signInUrl}>Sign in</a>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
