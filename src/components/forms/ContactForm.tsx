"use client";

import { ArrowRight, CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import Link from "next/link";
import * as React from "react";
import { flushSync } from "react-dom";

import { sendMessage, type ContactInput, type FormKind } from "@/app/actions/contact";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { checkCompany, checkEmail, checkMessage, checkName, checkSite, MESSAGE_LIMIT } from "@/lib/validation";

<<<<<<< HEAD
import { Field, SelectField } from "./Field";
=======
import { Field } from "./Field";
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
import { useHydrated } from "./useHydrated";

type Values = Omit<ContactInput, "kind">;
const EMPTY: Values = { name: "", email: "", company: "", site: "", topic: "", message: "", hp_ref: "" };
const CHECKS = {
  name: checkName,
  email: checkEmail,
  company: checkCompany,
  site: checkSite,
  topic: () => undefined,
  message: checkMessage,
};
type FieldName = keyof typeof CHECKS;
type Errors = Partial<Record<FieldName, string>>;

/** The words that change with the kind of form. */
const COPY: Record<FormKind, { message: string; hint: string; submit: string; done: string; doneBody: string; again: string }> = {
  message: {
    message: "Message",
    hint: "Please don't include passwords or card details.",
    submit: "Send message",
    done: "Your message is on its way",
    doneBody: "Thank you. We've received your message.",
    again: "Send another message",
  },
  call: {
    message: "What would you like to talk about?",
    hint: "A few lines is plenty: what you sell, who to, and what you'd like to change. Please don't include passwords or card details.",
    submit: "Request a call",
    done: "Your request is on its way",
    doneBody: "Thank you. We'll be in touch to agree a time that suits your time zone.",
    again: "Send another request",
  },
  audit: {
    message: "What would you like us to look at?",
    hint: "For example: not enough leads, ads that cost too much, or a website that doesn't convert. Please don't include passwords or card details.",
    submit: "Request my free audit",
    done: "Your audit request is on its way",
    doneBody: "Thank you. We'll be in touch to agree a time for your Free Growth Audit call.",
    again: "Send another request",
  },
};

export function ContactForm({
  kind = "message",
  topics = [],
  className,
}: {
  kind?: FormKind;
  /** Choices for "What would you like help with?". Leave out to hide the question. */
  topics?: string[];
  className?: string;
}) {
  const copy = COPY[kind];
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
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
      const result = await sendMessage({ ...values, kind });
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
<<<<<<< HEAD
          {sent.printed ? "Test message received" : copy.done}
=======
          {sent.printed ? "Test message received" : "Your message is on its way"}
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
        </h2>
        <p className="text-night-600">
          {sent.printed
            ? "You're in development mode without a webhook, so the message was printed in the terminal and not sent."
            : copy.doneBody}
        </p>
        <Button
          variant="outline"
          onClick={() => {
            // This button goes with the message. Put the focus on the first field of the new form.
            flushSync(() => setSent(null));
            formRef.current?.querySelector<HTMLInputElement>('[name="name"]')?.focus();
          }}
        >
<<<<<<< HEAD
          {copy.again}
=======
          Send another message
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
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
        <Field label="Your name" required autoComplete="name" maxLength={255} {...field("name")} />
        <Field label="Email" required type="email" inputMode="email" autoComplete="email" maxLength={254} {...field("email")} />
      </div>
      <div className={cn("grid gap-5", kind !== "message" && "sm:grid-cols-2")}>
        <Field label="Company" optional autoComplete="organization" maxLength={255} {...field("company")} />
        {kind !== "message" && (
          <Field
            label="Your website"
            optional
            type="text"
            inputMode="url"
            autoComplete="url"
            placeholder="yourcompany.com"
            maxLength={255}
            {...field("site")}
          />
        )}
      </div>
      {topics.length > 0 && (
        <SelectField label="What would you like help with?" optional options={topics} {...field("topic")} />
      )}
      <Field
        label={copy.message}
        required
        multiline
        rows={kind === "message" ? 6 : 5}
        maxLength={MESSAGE_LIMIT}
        hint={copy.hint}
        {...field("message")}
      />
      {/*
        Hidden from people and assistive technology; bots fill it in. Its name
        and label match nothing a browser autofills, so a real visitor's
        message isn't mistaken for spam.
      */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this empty
          <input
            name="hp_ref"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.hp_ref}
            onChange={(e) => {
              const { value } = e.target;
              setValues((v) => ({ ...v, hp_ref: value }));
            }}
          />
        </label>
      </div>
      <noscript>
        <p className="text-sm text-night-600">This form needs JavaScript. Turn it on in your browser, then reload the page.</p>
      </noscript>
<<<<<<< HEAD
      <p className="text-sm leading-relaxed text-night-600">
        We&apos;ll use these details to reply to you. Our{" "}
        <Link href="/privacy" className="font-medium text-brand-700 underline underline-offset-4 hover:text-brand-600">
          privacy policy
        </Link>{" "}
        explains how we handle them.
      </p>
=======
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
      {/* aria-disabled, not disabled, while sending, so the keyboard focus stays on the button. */}
      <Button
        type="submit"
        size="lg"
        disabled={!ready}
        aria-disabled={busy || undefined}
        className="w-full aria-disabled:pointer-events-none aria-disabled:opacity-50 sm:w-fit"
      >
        {busy ? <LoaderCircle className="animate-spin" aria-hidden /> : null}
        {busy ? "Sending…" : copy.submit}
        {!busy && <ArrowRight aria-hidden />}
      </Button>
    </form>
  );
}
