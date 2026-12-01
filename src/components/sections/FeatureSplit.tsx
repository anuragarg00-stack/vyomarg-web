import { Reveal } from "@/components/motion/Reveal";
import { Visual } from "@/components/product/Visual";
import type { Block } from "@/lib/content/types";
import { cn } from "@/lib/utils";

import { ArrowLink, CheckList, Eyebrow, Stage, type PanelTone } from "./primitives";

/** Text on one side and a product picture on the other, alternating down the page. */
export function FeatureSplit({
  block,
  reverse = false,
  tone = "ice",
  link,
}: {
  block: Block;
  reverse?: boolean;
  tone?: PanelTone;
  link?: { href: string; label: string };
}) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Reveal className={cn(reverse && "lg:order-2")}>
        <Eyebrow tone={tone === "clay" || tone === "peach" ? tone : "light"}>{block.eyebrow}</Eyebrow>
        <h2 className="mt-4 font-display text-display-3 font-bold text-prussian-950">{block.title}</h2>
        <p className="mt-4 text-lead text-prussian-600">{block.body}</p>
        <CheckList items={block.points} className="mt-7" />
        {link && (
          <ArrowLink href={link.href} className="mt-8">
            {link.label}
          </ArrowLink>
        )}
      </Reveal>
      <Reveal delay={0.1} className={cn("min-w-0", reverse && "lg:order-1")}>
        <Stage tone={tone}>
          <Visual visual={block.visual} />
        </Stage>
      </Reveal>
    </div>
  );
}
