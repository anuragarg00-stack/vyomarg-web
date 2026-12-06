"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { PlusIcon } from "lucide-react";
import * as React from "react";

import { cn } from "@/lib/utils";

function Accordion({ ...props }: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />;
}

function AccordionItem({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("border-b border-mist-200 last:border-b-0", className)}
      {...props}
    />
  );
}

/** The plus turns into a cross when open — easier to read at a glance than a chevron. */
function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/trigger flex flex-1 items-start justify-between gap-6 rounded-lg py-5 text-left text-base font-semibold text-night-900 transition-colors outline-none hover:text-brand-700 focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
          className,
        )}
        {...props}
      >
        {children}
        <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-mist-100 text-night-700 transition-colors group-hover/trigger:bg-mist-100 group-data-[state=open]/trigger:bg-brand-500 group-data-[state=open]/trigger:text-white">
          <PlusIcon
            className="size-4 transition-transform duration-300 group-data-[state=open]/trigger:rotate-45"
            aria-hidden="true"
          />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

/**
 * Closed answers stay in the page's HTML, only hidden, so search engines can
 * read them and they match the FAQ structured data. Because of that, they
 * close without an animation.
 */
function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      forceMount
      className="overflow-hidden text-[0.9375rem] leading-relaxed text-night-600 data-[state=closed]:hidden data-[state=open]:animate-accordion-down"
      {...props}
    >
      <div className={cn("pr-12 pb-5", className)}>{children}</div>
    </AccordionPrimitive.Content>
  );
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };
