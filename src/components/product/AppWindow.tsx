import { Lock } from "lucide-react";
import Image from "next/image";

import { crops, type CropName, type Screen } from "@/lib/content/screens";
import { cn } from "@/lib/utils";

/**
 * A macOS-style window around a product screen. The screens are the console as
 * it renders, with invented companies.
 */
export function AppWindow({
  screen,
  className,
  sizes = "(min-width: 1280px) 1100px, 100vw",
  priority,
  chrome = "full",
}: {
  screen: Screen;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** "full" names the screen; "slim" has only the three window buttons (for small windows). */
  chrome?: "full" | "slim";
}) {
  const full = chrome === "full";
  const dot = cn("rounded-full", full ? "size-3" : "size-2");
  return (
    <figure className={cn("relative overflow-hidden rounded-xl border border-prussian-950/10 bg-white font-ui shadow-float", className)}>
      <div aria-hidden className={cn("flex items-center gap-2 border-b border-prussian-950/[0.06] bg-mac-bar px-3", full ? "h-9" : "h-6")}>
        <span className="flex gap-1.5">
          <span className={cn(dot, "bg-mac-close")} />
          <span className={cn(dot, "bg-mac-minimise")} />
          <span className={cn(dot, "bg-mac-zoom")} />
        </span>
        {full && (
          <>
            <span className="mx-auto flex h-6 max-w-[60%] min-w-0 items-center gap-1.5 rounded-md bg-white px-3 text-[11px] font-medium text-prussian-500 ring-1 ring-prussian-950/[0.06]">
              <Lock className="size-3 shrink-0" />
              <span className="truncate">Vyomarg · {screen.title}</span>
            </span>
            <span className="w-[3.25rem]" />
          </>
        )}
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={screen.image}
          alt={screen.alt}
          sizes={sizes}
          priority={priority}
          placeholder="blur"
          className="size-full object-cover object-top"
        />
      </div>
    </figure>
  );
}

/** A close-up of one part of a screen, large enough to read. */
export function ScreenCrop({
  name,
  className,
  sizes = "(min-width: 1024px) 30rem, 100vw",
}: {
  name: CropName;
  className?: string;
  /** How wide the close-up is drawn; the full image is requested larger to match. */
  sizes?: string;
}) {
  const { screen, crop } = crops[name];
  const zoom = 100 / crop.w;
  return (
    <figure
      className={cn("relative overflow-hidden rounded-2xl border border-prussian-950/10 bg-white shadow-float", className)}
      style={{ aspectRatio: `${crop.w * screen.image.width} / ${crop.h * screen.image.height}` }}
    >
      <Image
        src={screen.image}
        alt={screen.alt}
        // Only a slice of the picture shows, so ask for enough pixels to keep that slice sharp.
        sizes={sizes.replace(/([\d.]+)(rem|px|vw)(?=\s*(?:,|$))/g, (_, n: string, unit: string) => `${Math.round(Number(n) * zoom)}${unit}`)}
        className="absolute max-w-none"
        style={{
          width: `${zoom * 100}%`,
          height: "auto",
          left: `${(-crop.x / crop.w) * 100}%`,
          top: `${(-crop.y / crop.h) * 100}%`,
        }}
      />
    </figure>
  );
}

/** A phone around a phone-width screen. */
export function Phone({ screen, className, sizes = "280px" }: { screen: Screen; className?: string; sizes?: string }) {
  return (
    <figure
      className={cn(
        "relative mx-auto w-full max-w-[16.5rem] rounded-[2.6rem] bg-prussian-950 p-2.5 shadow-frame ring-1 ring-white/10",
        className,
      )}
    >
      <div className="relative aspect-[390/844] overflow-hidden rounded-[2.1rem] bg-white">
        <Image src={screen.image} alt={screen.alt} sizes={sizes} placeholder="blur" className="size-full object-cover object-top" />
      </div>
    </figure>
  );
}

/** A laptop around a screen, for hero compositions. */
export function Laptop({
  screen,
  className,
  priority,
  sizes = "(min-width: 1280px) 1000px, 100vw",
}: {
  screen: Screen;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <figure className={cn("relative", className)}>
      <div className="relative mx-auto w-[90%] rounded-t-[1rem] bg-bezel p-[1.3%] pb-[1.8%] shadow-frame ring-1 ring-white/15 sm:rounded-t-[1.4rem]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[0.3rem] bg-white">
          <Image
            src={screen.image}
            alt={screen.alt}
            sizes={sizes}
            priority={priority}
            placeholder="blur"
            className="size-full object-cover object-top"
          />
        </div>
      </div>
      <div aria-hidden className="relative h-2.5 rounded-b-[1.25rem] bg-gradient-to-b from-ice-200 to-ice-400 shadow-float sm:h-4">
        <span className="absolute top-0 left-1/2 h-1 w-[14%] -translate-x-1/2 rounded-b-lg bg-ice-400/80 sm:h-2" />
      </div>
    </figure>
  );
}
