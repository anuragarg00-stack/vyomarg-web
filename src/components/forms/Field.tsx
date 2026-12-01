"use client";

import * as React from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  name: string;
  label: string;
  error?: string;
  optional?: boolean;
  hint?: string;
} & (
  | ({ multiline?: false } & Omit<React.ComponentProps<"input">, "name">)
  | ({ multiline: true } & Omit<React.ComponentProps<"textarea">, "name">)
);

/** A labelled input whose hint and error are announced with it. */
export function Field({ name, label, error, optional, hint, multiline, ...props }: Props) {
  const id = React.useId();
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  const shared = { id, name, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy };

  return (
    <div className="grid content-start gap-2">
      <Label htmlFor={id} className="flex items-baseline justify-between text-sm font-semibold text-prussian-800">
        {label}
        {optional && <span className="text-xs font-normal text-prussian-500">Optional</span>}
      </Label>
      {multiline ? (
        <Textarea {...(props as React.ComponentProps<"textarea">)} {...shared} />
      ) : (
        <Input {...(props as React.ComponentProps<"input">)} {...shared} />
      )}
      {hint && (
        <p id={`${id}-hint`} className="text-[0.8125rem] text-prussian-500">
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
