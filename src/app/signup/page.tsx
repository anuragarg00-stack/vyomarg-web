import type { Metadata } from "next";

import { SignupForm } from "@/components/forms/SignupForm";
import { Horizon, Starfield } from "@/components/illustrations/Sky";
import { SpotTile } from "@/components/illustrations/spots";
import { Emph, HandNote, Swoosh } from "@/components/motion/Doodles";
import { Rise } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/sections/primitives";
import { SIGNUP_STEPS } from "@/components/sections/SignupSection";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Create a free account",
  description: "Create a free Business Data account to search records and compare their scores. You don't need a card.",
  path: "/signup",
});

/** On a phone the form comes before the steps; on a wide screen it sits beside them. */
export default function SignupPage() {
  return (
    <section className="bg-deep relative isolate overflow-hidden text-white">
      <Starfield quiet className="-z-20" />
      <div className="container-site grid gap-y-10 pt-32 pb-32 sm:pt-40 lg:grid-cols-[0.9fr_1.1fr] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:pb-48">
        <Rise fade={false} className="lg:col-start-1 lg:row-start-1">
          <HandNote tone="dark">no card needed</HandNote>
          <h1 className="mt-3 font-display text-display-1 font-bold">
            {"Start "}
            <Emph tone="dark" underline={false}>
              <Swoosh>for free</Swoosh>
            </Emph>
          </h1>
          <p className="mt-7 max-w-lg text-lead text-white/85">
            Create an account and look around. You pay only when you want a record&apos;s contact details.
          </p>
        </Rise>

        <Rise delay={0.1} className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
          <h2 className="sr-only">Your details</h2>
          <SignupForm />
        </Rise>

        <Rise delay={0.15} className="lg:col-start-1 lg:row-start-2">
          <h2 className="sr-only">What happens next</h2>
          <ol className="grid gap-5">
            {SIGNUP_STEPS.map(({ icon, text }) => (
              <li key={text} className="flex items-center gap-4">
                <SpotTile icon={icon} size="md" tone="mist" />
                <span className="text-[0.9875rem] text-white/90">{text}</span>
              </li>
            ))}
          </ol>
          <ArrowLink href="/pricing" tone="dark" className="mt-10">
            See what&apos;s free
          </ArrowLink>
        </Rise>
      </div>
      {/* Low enough that the planet's edge stays below the text and the form. Last, so it can't cover the
          screen before the content above arrives; behind everything, after the stars. */}
      <Horizon className="-z-20 h-[10rem] lg:h-[13rem]" />
    </section>
  );
}
