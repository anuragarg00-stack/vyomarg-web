"use client";

import { ArrowRight, CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import * as React from "react";
import { flushSync } from "react-dom";

import { sendMessage, type ContactInput } from "@/app/actions/contact";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { checkCompany, checkEmail, checkMessage, checkName, MESSAGE_LIMIT } from "@/lib/validation";

import { Field } from "./Field";
import { useHydrated } from "./useHydrated";

const EMPTY: ContactInput = { name: "", email: "", company: "", message: "", website: "" };
const CHECKS = { name: checkName, email: checkEmail, company: checkCompany, message: checkMessage };
type FieldName = keyof typeof CHECKS;
type Errors = Partial<Record<FieldName, string>>;

export function ContactForm({ className }: { className?: string }) {
  const [values, setValues] = React.useState(EMPTY);
  const [errors, setErrors] = React.useState<Errors>({});
  const [problem, setProblem] = React.useState<string | null>(null);
  const [sent, setSent] = React.useState<{ printed: boolean } | null>(null);
  const [busy, setBusy] = React.useState(false);
  const sending = React.useRef(false);
  const formRef = React.useRef<HTMLFormElement>(null);
  const doneRef = React.useRef<HTMLHeadingElement>(null);
  const problemRef = React.useRef<HTMLDivElement>(null);
  const ready = useHydrated();

  React.useEffect(() => {
    if (sent) doneRef.current?.focus();
  }, [sent]);

  // The message sits above the fields, so on a phone it can be off screen.
  React.useEffect(() => {
    if (problem) problemRef.current?.scrollIntoView({ block: "nearest" });
  }, [problem]);

  const field = (name: FieldName) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = e.target;
      setValues((v) => ({ ...v, [name]: value }));
      if (errors[name]) setErrors((x) => ({ ...x, [name]: CHECKS[name](value) }));
    },
    onBlur: () => {
      if (values[name]) setErrors((x) => ({ ...x, [name]: CHECKS[name](values[name]) }));
    },
  });

  function showErrors(found: Errors) {
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (sending.current) return;
    setProblem(null);

    const found: Errors = {};
    for (const name of Object.keys(CHECKS) as FieldName[]) {
      const message = CHECKS[name](values[name]);
      if (message) found[name] = message;
    }
    showErrors(found);
    if (Object.keys(found).length > 0) return;

    sending.current = true;
    setBusy(true);
    try {
      const result = await sendMessage(values);
      if (result.ok) {
        setSent({ printed: Boolean(result.printed) });
        setValues(EMPTY);
      } else {
        setProblem(result.message);
        if (result.fieldErrors) showErrors(result.fieldErrors);
      }
    } catch {
      setProblem("We couldn't reach our server. Check your connection, then try again.");
    } finally {
      sending.current = false;
      setBusy(false);
    }
  }

  if (sent) {
    return (
      <div className={cn("flex flex-col items-start gap-4 rounded-3xl border border-mist-200 bg-white p-6 sm:p-8", className)}>
        <span className="grid size-12 place-items-center rounded-full bg-success-50 text-success-600">
          <CircleCheck className="size-6" aria-hidden />
        </span>
        <h2 ref={doneRef} tabIndex={-1} className="font-display text-display-4 font-bold text-night-950 outline-none">
          {sent.printed ? "Test message received" : "Your message is on its way"}
        </h2>
        <p className="text-night-600">
          {sent.printed
            ? "You're in development mode without a webhook, so the message was printed in the terminal and not sent."
            : "Thank you. If you need an answer, we'll reply to the email address you gave."}
        </p>
        <Button
          variant="outline"
          onClick={() => {
            // This button goes with the message. Put the focus on the first field of the new form.
            flushSync(() => setSent(null));
            formRef.current?.querySelector<HTMLInputElement>('[name="name"]')?.focus();
          }}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      method="post"
      onSubmit={onSubmit}
      noValidate
      className={cn("grid gap-5 rounded-3xl border border-mist-200 bg-white p-5 sm:p-8", className)}
    >
      {problem && (
        <Alert ref={problemRef} variant="destructive" className="border-destructive/30">
          <CircleAlert aria-hidden />
          <AlertDescription>{problem}</AlertDescription>
        </Alert>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" autoComplete="name" maxLength={255} {...field("name")} />
        <Field label="Email" type="email" inputMode="email" autoComplete="email" maxLength={254} {...field("email")} />
      </div>
      <Field label="Company" optional autoComplete="organization" maxLength={255} {...field("company")} />
      <Field
        label="Message"
        multiline
        rows={6}
        maxLength={MESSAGE_LIMIT}
        hint="Please don't include passwords or card details."
        {...field("message")}
      />
      {/* Hidden from people and assistive technology; bots fill it in. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => {
              const { value } = e.target;
              setValues((v) => ({ ...v, website: value }));
            }}
          />
        </label>
      </div>
      <noscript>
        <p className="text-sm text-night-600">This form needs JavaScript. Turn it on in your browser, then reload the page.</p>
      </noscript>
      {/* aria-disabled, not disabled, while sending, so the keyboard focus stays on the button. */}
      <Button
        type="submit"
        size="lg"
        disabled={!ready}
        aria-disabled={busy || undefined}
        className="w-full aria-disabled:pointer-events-none aria-disabled:opacity-50 sm:w-fit"
      >
        {busy ? <LoaderCircle className="animate-spin" aria-hidden /> : null}
        {busy ? "Sending…" : "Send message"}
        {!busy && <ArrowRight aria-hidden />}
      </Button>
    </form>
  );
}
