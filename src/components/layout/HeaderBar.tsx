"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { Starfield } from "@/components/illustrations/Sky";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { DARK_HERO_ROUTES } from "@/lib/site";
import { cn } from "@/lib/utils";

import { LogoLink } from "./Logo";
import { MobileNav } from "./MobileNav";
import type { MenuItem, SiteMenus } from "./nav-types";

/** The entry offer, shown beside the Services and Solutions menus. */
const AUDIT_PROMO = {
  title: "Not sure where to start?",
  body: "Book a Free Growth Audit. We look at how you win customers today and suggest the first step.",
  cta: "About the audit",
  href: "/growth-audit",
};

/**
 * The site header.
 *
 * Over a night-sky hero it starts transparent with light text. Once the page
 * scrolls, or a menu opens, it becomes a floating white bar. Menus are Radix
 * Navigation Menu: hover or click to open, arrow keys between triggers, Escape
 * to close, focus returned to the trigger.
 */
export function HeaderBar({ menus }: { menus: SiteMenus }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [openMenu, setOpenMenu] = React.useState("");

  React.useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setScrolled(window.scrollY > 12));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // A route change closes any open menu. The footer stays in place between
  // pages, so a footer link would keep the focus while the new page shows its
  // top; the next Tab would jump down to the footer. Start from the page instead.
  React.useEffect(() => {
    setOpenMenu("");
    if (document.activeElement?.closest("footer")) document.getElementById("main")?.focus({ preventScroll: true });
  }, [pathname]);

  const floating = scrolled || openMenu !== "";
  const onDark = DARK_HERO_ROUTES.has(pathname) && !floating;
  const tone = triggerTone(onDark);
  const section = (prefix: string) => pathname === prefix || pathname.startsWith(`${prefix}/`);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "mx-auto max-w-[84rem] transition-[padding] duration-300",
          floating ? "px-2 pt-2 sm:px-3 sm:pt-3" : "px-0 pt-0 sm:px-1 sm:pt-1",
        )}
      >
        <div
          className={cn(
<<<<<<< HEAD
            "relative flex h-16 items-center gap-2 rounded-2xl border px-4 transition-[background-color,box-shadow,border-color] duration-300 sm:gap-3 sm:px-5 lg:h-[4.75rem] lg:gap-4 xl:gap-6",
            // Nearly opaque: any more of the night sky showing through turns
            // the bar a muddy grey-blue beside the pure white menu panels.
            floating ? "border-mist-200/80 bg-white/95 shadow-card backdrop-blur-md" : "border-transparent bg-transparent",
=======
            "relative flex h-16 items-center gap-3 rounded-2xl border px-4 transition-[background-color,box-shadow,border-color] duration-300 sm:px-5 lg:h-[4.75rem] lg:gap-6",
            floating
              ? "border-mist-200/80 bg-white/95 shadow-card backdrop-blur-md supports-[backdrop-filter]:bg-white/85"
              : "border-transparent bg-transparent",
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
          )}
        >
          <LogoLink className={cn("transition-colors duration-300", onDark ? "text-white" : "text-night-950")} />

          <NavigationMenu
            value={openMenu}
            onValueChange={setOpenMenu}
            aria-label="Main"
            className="hidden lg:flex"
            delayDuration={80}
          >
            <NavigationMenuList className="gap-0 xl:gap-1">
              <Menu value="services" label="Services" tone={tone} active={section("/services")}>
                <WithPromo promo={AUDIT_PROMO}>
                  <div className="grid content-start gap-1">
                    <MenuLinks items={menus.services} pathname={pathname} className="grid grid-cols-2 gap-1" />
                    <OverviewLink item={menus.overviews.services} pathname={pathname} />
                  </div>
                </WithPromo>
              </Menu>
              <Menu value="solutions" label="Solutions" tone={tone} active={section("/solutions")}>
                <WithPromo promo={AUDIT_PROMO}>
                  <div className="grid content-start gap-1">
                    <MenuLinks items={menus.solutions} pathname={pathname} className="grid grid-cols-2 gap-1" />
                    <OverviewLink item={menus.overviews.solutions} pathname={pathname} />
                  </div>
                </WithPromo>
              </Menu>
              <Menu value="industries" label="Industries" tone={tone} active={section("/industries")}>
                <div className="grid w-[min(44rem,calc(100vw-3rem))] gap-1 p-3">
                  <MenuLinks items={menus.industries} pathname={pathname} className="grid grid-cols-2 gap-1" />
                  <OverviewLink item={menus.overviews.industries} pathname={pathname} />
                </div>
              </Menu>
              {menus.top.slice(0, 1).map((item) => (
                <TopLink key={item.href} item={item} tone={tone} active={section(item.href)} />
              ))}
              <Menu
                value="about"
                label="About"
                tone={tone}
                active={menus.company.some((item) => section(item.href))}
              >
                <MenuLinks
                  items={menus.company}
                  pathname={pathname}
                  className="grid w-[min(22rem,calc(100vw-3rem))] gap-0.5 p-3"
                />
              </Menu>
              {menus.top.slice(1).map((item) => (
                <TopLink key={item.href} item={item} tone={tone} active={section(item.href)} />
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          {/* Book a call shows at every width. On a 320px phone the floating bar
              has 272px inside its padding, and the row needs about 262: logo 108
              (h-8, viewBox 1198 x 354) + gap 8 + button about 104 with its arrow
              hidden + gap 6 + menu button 44, less that button's -8 margin. */}
          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <Button asChild size="sm" variant={onDark ? "gold" : "default"}>
              <Link href={menus.book.href} aria-current={pathname === menus.book.href ? "page" : undefined}>
                {menus.book.title}
                <ArrowRight aria-hidden className="hidden sm:block" />
              </Link>
            </Button>
            <MobileNav menus={menus} onDark={onDark} pathname={pathname} />
          </div>
        </div>
      </div>
    </header>
  );
}

function triggerTone(onDark: boolean) {
<<<<<<< HEAD
  return cn(
    "px-3 xl:px-4",
    onDark
      ? "text-white/90 hover:bg-white/10 hover:text-white focus-visible:bg-white/10 data-[state=open]:bg-white/10 data-[active]:text-white"
      : "text-night-800 hover:bg-mist-100 hover:text-night-950 focus-visible:bg-mist-100 data-[state=open]:bg-mist-100 data-[state=open]:text-night-950 data-[active]:text-brand-700",
  );
=======
  return onDark
    ? "text-white/90 hover:bg-white/10 hover:text-white focus-visible:bg-white/10 data-[state=open]:bg-white/10 data-[active]:text-white"
    : "text-night-800 hover:bg-mist-100 hover:text-night-950 focus-visible:bg-mist-100 data-[state=open]:bg-mist-100 data-[state=open]:text-night-950 data-[active]:text-brand-700";
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
}

function Menu({
  value,
  label,
  tone,
  active,
  children,
}: {
  value: string;
  label: string;
  tone: string;
  /** The current page is one of this menu's pages. */
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <NavigationMenuItem value={value}>
      <NavigationMenuTrigger className={tone} data-active={active ? "" : undefined}>
        {label}
      </NavigationMenuTrigger>
      <NavigationMenuContent>{children}</NavigationMenuContent>
    </NavigationMenuItem>
  );
}

function TopLink({ item, tone, active }: { item: MenuItem; tone: string; active: boolean }) {
  return (
    <NavigationMenuItem>
      <NavigationMenuLink asChild active={active}>
        <Link href={item.href} className={cn(navigationMenuTriggerStyle(), tone)}>
          {item.title}
        </Link>
      </NavigationMenuLink>
    </NavigationMenuItem>
  );
}

/** Menu links: a picture, a title and a one-line description. */
function MenuLinks({ items, pathname, className }: { items: MenuItem[]; pathname: string; className?: string }) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item.href}>
          <NavigationMenuLink asChild active={pathname === item.href}>
            <Link
              href={item.href}
              className="group/link flex gap-3 rounded-2xl p-3 text-sm hover:bg-mist-50 focus-visible:bg-mist-50 data-[active]:bg-mist-100"
            >
              <span className="shrink-0 transition-transform duration-200 group-hover/link:-rotate-6 motion-reduce:transition-none">
                {item.icon}
              </span>
              <span className="min-w-0">
                <span className="block text-[0.9375rem] font-semibold text-night-950">{item.title}</span>
<<<<<<< HEAD
                {item.description && (
                  <span className="mt-0.5 block text-[0.8125rem] leading-snug text-night-500">{item.description}</span>
                )}
=======
                <span className="mt-0.5 block text-[0.8125rem] leading-snug text-night-500">{item.description}</span>
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
              </span>
            </Link>
          </NavigationMenuLink>
        </li>
      ))}
    </ul>
  );
}

<<<<<<< HEAD
/** The menu's overview page, after its own links, lined up with their pictures. */
function OverviewLink({ item, pathname }: { item: MenuItem; pathname: string }) {
  return (
    <NavigationMenuLink asChild active={pathname === item.href}>
      <Link
        href={item.href}
        className="group/all inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-brand-700 hover:bg-mist-50 hover:text-brand-800 focus-visible:bg-mist-50 data-[active]:bg-mist-100"
      >
        {item.title}
        <ArrowRight
          className="size-4 transition-transform duration-200 group-hover/all:translate-x-0.5 motion-reduce:transition-none"
          aria-hidden
        />
      </Link>
    </NavigationMenuLink>
  );
}

/**
 * Links beside a small night-sky card with one next step. Wide enough that the
 * panel starts left of its button, so the pointer can move straight down to
 * the lower links without leaving the menu.
=======
/**
 * A column of links beside a small night-sky card with one next step. Wide
 * enough that the panel starts left of its button, so the pointer can move
 * straight down to the lower links without leaving the menu.
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
 */
function WithPromo({
  promo,
  children,
}: {
  promo: { title: string; body: string; cta: string; href: string };
  children: React.ReactNode;
}) {
  return (
<<<<<<< HEAD
    <div className="grid w-[min(60rem,calc(100vw-3rem))] grid-cols-[1fr_15rem] gap-3 p-3">
=======
    <div className="grid w-[min(48rem,calc(100vw-3rem))] grid-cols-[1fr_15rem] gap-3 p-3">
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
      {children}
      <div className="bg-deep relative isolate flex flex-col justify-end overflow-hidden rounded-2xl p-5 text-white">
        <div aria-hidden className="bg-glow pointer-events-none absolute inset-0 -z-10 opacity-90" />
        <Starfield quiet className="-z-10" />
        <p className="font-display text-xl leading-tight font-bold">{promo.title}</p>
        <p className="mt-2 text-sm text-white/80">{promo.body}</p>
        <NavigationMenuLink asChild>
          <Link
            href={promo.href}
            className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-night-950 hover:bg-mist-100"
          >
            {promo.cta} <ArrowRight className="size-4" aria-hidden />
          </Link>
        </NavigationMenuLink>
      </div>
    </div>
  );
}
