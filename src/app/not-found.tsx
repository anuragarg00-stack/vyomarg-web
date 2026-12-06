import type { Metadata } from "next";

import { SpotCompass, SpotPin, SpotTelescope } from "@/components/illustrations/spots";
import { Emph } from "@/components/motion/Doodles";
import { PageHero } from "@/components/sections/PageHero";
import { TileFan } from "@/components/sections/TileFan";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageHero
      layout="split"
      eyebrow="Page not found"
      eyebrowIcon={SpotCompass}
      title={
        <>
          You&apos;re off <Emph>the path</Emph>
        </>
      }
      lead="This page doesn't exist, or it has moved."
      primary={{ label: "Go to the home page", href: "/" }}
<<<<<<< HEAD
      secondary={{ label: "See our services", href: "/services" }}
=======
      secondary={{ label: "See how it works", href: "/product" }}
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
      visual={<TileFan tiles={[{ icon: SpotPin, tone: "mist" }, { icon: SpotCompass, tone: "gold" }, { icon: SpotTelescope, tone: "blush" }]} />}
    />
  );
}
