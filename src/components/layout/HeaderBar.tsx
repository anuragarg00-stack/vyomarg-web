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
import { DARK_HERO_ROUTES, signInUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

import { LogoLink } from "./Logo";
import { MobileNav } from "./MobileNav";
import type { MenuItem, SiteMenus } from "./nav-types";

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

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "mx-auto max-w-[82rem] transition-[padding] duration-300",
          floating ? "px-2 pt-2 sm:px-3 sm:pt-3" : "px-0 pt-0 sm:px-1 sm:pt-1",
        )}
      >
        <div
          className={cn(
            "relative flex h-16 items-center gap-3 rounded-2xl border px-4 transition-[background-color,box-shadow,border-color] duration-300 sm:px-5 lg:h-[4.75rem] lg:gap-6",
            floating
              ? "border-mist-200/80 bg-white/95 shadow-card backdrop-blur-md supports-[backdrop-filter]:bg-white/85"
              : "border-transparent bg-transparent",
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
            <NavigationMenuList>
              <Menu value="product" label="Product" tone={tone}>
                <WithPromo
                  promo={{ title: "Try it before you sign up", body: "Use a small working version on our home page.", cta: "Try the demo", href: "/#try" }}
                >
                  <MenuLinks items={menus.product} pathname={pathname} className="grid gap-0.5" />
                </WithPromo>
              </Menu>
              <Menu value="features" label="Features" tone={tone}>
                <MenuLinks
                  items={menus.features}
                  pathname={pathname}
                  className="grid w-[min(44rem,calc(100vw-3rem))] grid-cols-2 gap-1 p-3"
                />
              </Menu>
              <Menu value="solutions" label="Who it's for" tone={tone}>
                <WithPromo
                  promo={{ title: "Not sure where to start?", body: "See how the scores and filters fit what you sell.", cta: "How it works", href: "/product" }}
                >
                  <MenuLinks items={menus.solutions} pathname={pathname} className="grid gap-0.5" />
                </WithPromo>
              </Menu>
              <NavigationMenuItem>
                <NavigationMenuLink asChild active={pathname === "/pricing"}>
                  <Link href="/pricing" className={cn(navigationMenuTriggerStyle(), tone)}>
                    Pricing
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <Menu value="company" label="Company" tone={tone}>
                <MenuLinks
                  items={menus.company}
                  pathname={pathname}
                  className="grid w-[min(22rem,calc(100vw-3rem))] gap-0.5 p-3"
                />
              </Menu>
            </NavigationMenuList>
          </NavigationMenu>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className={cn("hidden lg:inline-flex", onDark && "text-white hover:bg-white/10 hover:text-white")}
            >
              <a href={signInUrl}>Sign in</a>
            </Button>
            <Button asChild size="sm" variant={onDark ? "gold" : "default"} className="hidden sm:inline-flex">
              <Link href="/signup">
                Start free
                <ArrowRight aria-hidden />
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
  return onDark
    ? "text-white/90 hover:bg-white/10 hover:text-white focus-visible:bg-white/10 data-[state=open]:bg-white/10 data-[active]:text-white"
    : "text-night-800 hover:bg-mist-100 hover:text-night-950 focus-visible:bg-mist-100 data-[state=open]:bg-mist-100 data-[state=open]:text-night-950 data-[active]:text-brand-700";
}

function Menu({
  value,
  label,
  tone,
  children,
}: {
  value: string;
  label: string;
  tone: string;
  children: React.ReactNode;
}) {
  return (
    <NavigationMenuItem value={value}>
      <NavigationMenuTrigger className={tone}>{label}</NavigationMenuTrigger>
      <NavigationMenuContent>{children}</NavigationMenuContent>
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
                <span className="mt-0.5 block text-[0.8125rem] leading-snug text-night-500">{item.description}</span>
              </span>
            </Link>
          </NavigationMenuLink>
        </li>
      ))}
    </ul>
  );
}

/**
 * A column of links beside a small night-sky card with one next step. Wide
 * enough that the panel starts left of its button, so the pointer can move
 * straight down to the lower links without leaving the menu.
 */
function WithPromo({
  promo,
  children,
}: {
  promo: { title: string; body: string; cta: string; href: string };
  children: React.ReactNode;
}) {
  return (
    <div className="grid w-[min(48rem,calc(100vw-3rem))] grid-cols-[1fr_15rem] gap-3 p-3">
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
