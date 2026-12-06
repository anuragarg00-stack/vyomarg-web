"use client";

import { ChevronDown } from "lucide-react";
import * as React from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type Props = {
  name: string;
  label: string;
  error?: string;
  optional?: boolean;
  /**
   * Tells assistive technology the field must be filled in. It sets
   * aria-required rather than the HTML attribute, so the browser's own
   * error bubbles don't replace the form's messages.
   */
  required?: boolean;
  hint?: string;
} & (
  | ({ multiline?: false } & Omit<React.ComponentProps<"input">, "name">)
  | ({ multiline: true } & Omit<React.ComponentProps<"textarea">, "name">)
);

/** A labelled input whose hint and error are announced with it. */
export function Field({ name, label, error, optional, required, hint, multiline, ...props }: Props) {
  const id = React.useId();
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  const shared = {
    id,
    name,
    "aria-required": required ? true : undefined,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
  };

  return (
    <div className="grid content-start gap-2">
      <Label htmlFor={id} className="flex items-baseline justify-between text-sm font-semibold text-night-800">
        {label}
        {optional && <span className="text-xs font-normal text-night-500">Optional</span>}
      </Label>
      {multiline ? (
        <Textarea {...(props as React.ComponentProps<"textarea">)} {...shared} />
      ) : (
        <Input {...(props as React.ComponentProps<"input">)} {...shared} />
      )}
      {hint && (
        <p id={`${id}-hint`} className="text-[0.8125rem] text-night-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-[0.8125rem] font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

/** A labelled drop-down list, styled like the text fields. The first choice is "Choose one". */
export function SelectField({
  name,
  label,
  error,
  optional,
  options,
  className,
  ...props
}: {
  name: string;
  label: string;
  error?: string;
  optional?: boolean;
  options: string[];
} & Omit<React.ComponentProps<"select">, "name" | "children">) {
  const id = React.useId();
  return (
    <div className="grid content-start gap-2">
      <Label htmlFor={id} className="flex items-baseline justify-between text-sm font-semibold text-night-800">
        {label}
        {optional && <span className="text-xs font-normal text-night-500">Optional</span>}
      </Label>
      <div className="relative">
        <select
          id={id}
          name={name}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(
            "h-12 w-full appearance-none rounded-xl border border-input bg-card pr-11 pl-4 text-base text-night-950 shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/40 aria-invalid:border-destructive aria-invalid:ring-destructive/20 sm:text-[0.9375rem]",
            className,
          )}
          {...props}
        >
          <option value="">Choose one</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-night-500" />
      </div>
      {error && (
        <p id={`${id}-error`} className="text-[0.8125rem] font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
