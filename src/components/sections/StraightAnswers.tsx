import { Check, Minus } from "lucide-react";

import { Emph, Swoosh } from "@/components/motion/Doodles";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

import { ArrowLink, SectionHeading } from "./primitives";

const YES = [
  "You see the cost before any credits are used.",
  "Each record is charged only once to your account.",
  "Exports never contain masked details. Locked records are unlocked at a cost you see first, or left out if your credits don't cover them.",
  "The rules behind each recommendation are on this site for anyone to read.",
  "Other customers can't see your flags or your feedback.",
];

const NO = [
  "That every phone number and email works. We don't test them.",
  "That every record has a phone number or email. Check the masked numbers first: a placeholder such as “N/A” can count as a phone number.",
  "That records are always up to date. They change when our team imports lists.",
  "That a high score means a sale. It only shows how closely a company matches.",
  "That a record is yours alone. Other customers can unlock it too.",
  "That someone has agreed to hear from you. Check the rules before you call or message.",
  "A credit back when a number is wrong.",
];

/** What customers can rely on, next to what we don't promise. */
export function StraightAnswers({ className, withLink = true }: { className?: string; withLink?: boolean }) {
  return (
    <section aria-labelledby="straight-heading" className={cn("section-y", className)}>
      <div className="container-site">
        <SectionHeading
          id="straight-heading"
          eyebrow="Straight answers"
          note="better to know now"
          title={
            <>
              {"What we promise, "}
              <Emph underline={false}>
                and what <Swoosh>we don&apos;t.</Swoosh>
              </Emph>
            </>
          }
          lead="A lead tool is only useful if you know what it can do. So here are both sides."
        />
        <div className="mt-12 grid gap-4 sm:mt-14 lg:grid-cols-2">
          <Reveal className="rounded-[2rem] border border-mist-200 bg-white p-7 sm:p-10">
            <h3 className="font-display text-display-4 font-bold text-night-950">You can rely on this</h3>
            <ul className="mt-6 grid gap-4">
              {YES.map((item) => (
                <Item key={item} icon={<Check className="size-3.5" strokeWidth={3} aria-hidden />} className="bg-brand-500 text-white">
                  {item}
                </Item>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08} className="rounded-[2rem] border border-blush-200 bg-blush-50 p-7 sm:p-10">
            <h3 className="font-display text-display-4 font-bold text-night-950">We don&apos;t promise this</h3>
            <ul className="mt-6 grid gap-4">
              {NO.map((item) => (
                <Item key={item} icon={<Minus className="size-3.5" strokeWidth={3} aria-hidden />} className="bg-blush-200 text-blush-900">
                  {item}
                </Item>
              ))}
            </ul>
          </Reveal>
        </div>
        {withLink && (
          <div className="mt-10 flex justify-center">
            <ArrowLink href="/data">More about our data</ArrowLink>
          </div>
        )}
      </div>
    </section>
  );
}

function Item({ icon, className, children }: { icon: React.ReactNode; className: string; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-[0.9875rem] leading-relaxed text-night-800">
      <span className={cn("mt-0.5 grid size-6 shrink-0 place-items-center rounded-full", className)}>{icon}</span>
      {children}
    </li>
  );
}
