import { SignupForm } from "@/components/forms/SignupForm";
import { Starfield } from "@/components/illustrations/Sky";
import { SpotMail, SpotTelescope, SpotTile, SpotUnlock } from "@/components/illustrations/spots";
import { Sparkle } from "@/components/motion/Doodles";
import { Reveal } from "@/components/motion/Reveal";

/** What happens after signing up. The /signup page shows these too. */
export const SIGNUP_STEPS = [
  { icon: SpotMail, text: "Create your account, then use the link we email you to set a password." },
  { icon: SpotTelescope, text: "Search, filter and compare scores for free." },
  { icon: SpotUnlock, text: "Add credits when you want to unlock a record." },
];

/** The closing section: what happens next on the left, the form on the right. */
export function SignupSection() {
  return (
    <section id="signup" aria-labelledby="signup-heading" className="section-y bg-background">
      <div className="container-site">
        <div className="bg-deep relative isolate overflow-hidden rounded-[2rem] px-3 py-10 text-white xs:px-5 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div aria-hidden className="bg-glow pointer-events-none absolute inset-0 -z-10" />
          <Starfield quiet className="-z-10" />
          <Sparkle className="top-8 right-10 hidden text-gold-400 sm:block" />
          <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <Reveal className="px-2 xs:px-0">
              <h2 id="signup-heading" className="font-display text-display-2 font-bold">
                Start looking for free
              </h2>
              <p className="mt-5 text-lead text-white/85">
                Create an account and look around. You only need credits when you want a record&apos;s contact details.
              </p>
              <ul className="mt-9 grid gap-5">
                {SIGNUP_STEPS.map(({ icon, text }) => (
                  <li key={text} className="flex items-center gap-4">
                    <SpotTile icon={icon} size="md" tone="mist" />
                    <span className="text-[0.9875rem] text-white/90">{text}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <SignupForm />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
