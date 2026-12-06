"use client";

import { ArrowRight, CircleAlert, LoaderCircle, MailCheck } from "lucide-react";
import Link from "next/link";
import * as React from "react";
import { flushSync } from "react-dom";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { resendLink, submitSignup, type SignupInput } from "@/lib/signup";
import { registerUrl, signInUrl, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { checkCompany, checkEmail, checkName, checkPhone } from "@/lib/validation";

import { Field } from "./Field";
import { useHydrated } from "./useHydrated";

const EMPTY: SignupInput = { name: "", email: "", phone: "", company: "" };
const CHECKS = { name: checkName, email: checkEmail, phone: checkPhone, company: checkCompany };
type FieldName = keyof SignupInput;
type Errors = Partial<Record<FieldName, string>>;

const card = "rounded-3xl bg-white p-5 text-left text-night-950 shadow-card sm:p-8";

/**
 * Create a free account. Without an API to post to, this is a link to the
 * console's own sign-up page.
 */
export function SignupForm({ className }: { className?: string }) {
  return siteConfig.apiBaseUrl ? <RegisterForm className={className} /> : <RegisterLink className={className} />;
}

function RegisterLink({ className }: { className?: string }) {
  return (
    <div className={cn(card, "grid gap-5", className)}>
      <h3 className="font-display text-display-4 font-bold">Create your account in the app</h3>
      <p className="text-night-600">
        You&apos;ll need your name and email address. A phone number and company name are optional, and you don&apos;t need a
        card.
      </p>
      <Button asChild size="lg" className="w-full">
        <a href={registerUrl}>
          Go to sign-up <ArrowRight aria-hidden />
        </a>
      </Button>
      <SmallPrint />
    </div>
  );
}

/**
 * Fields are checked when you leave them and again when you submit; the first
 * problem gets the focus. The message afterwards is the same whether or not the
 * address already has an account.
 */
function RegisterForm({ className }: { className?: string }) {
  const [values, setValues] = React.useState(EMPTY);
  const [errors, setErrors] = React.useState<Errors>({});
  const [status, setStatus] = React.useState<"idle" | "sending" | "done">("idle");
  const [problem, setProblem] = React.useState<React.ReactNode>(null);
  const sending = React.useRef(false);
  const formRef = React.useRef<HTMLFormElement>(null);
  const problemRef = React.useRef<HTMLDivElement>(null);
  const ready = useHydrated();

  // The message sits above the fields, so on a phone it can be off screen.
  React.useEffect(() => {
    if (problem) problemRef.current?.scrollIntoView({ block: "nearest" });
  }, [problem]);

  const field = (name: FieldName) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      const { value } = e.target;
      setValues((v) => ({ ...v, [name]: value }));
      // Once a field shows an error, clear it as soon as it is fixed.
      if (errors[name]) setErrors((x) => ({ ...x, [name]: CHECKS[name](value) }));
    },
    onBlur: () => {
      if (values[name]) setErrors((x) => ({ ...x, [name]: CHECKS[name](values[name]) }));
    },
  });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (sending.current) return;
    setProblem(null);

    const found: Errors = {};
    for (const name of Object.keys(CHECKS) as FieldName[]) {
      const message = CHECKS[name](values[name]);
      if (message) found[name] = message;
    }
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
      return;
    }

    sending.current = true;
    setStatus("sending");
    const result = await submitSignup(values);
    sending.current = false;
    if (result.kind === "accepted") {
      setStatus("done");
      return;
    }
    setStatus("idle");
    if (result.kind === "error" && result.field) {
      // The API turned down one field: mark it, and put the focus there.
      setErrors({ [result.field]: result.message });
      formRef.current?.querySelector<HTMLInputElement>(`[name="${result.field}"]`)?.focus();
      return;
    }
    setProblem(
      result.kind === "error" ? (
        result.message
      ) : (
        <p>
          We couldn&apos;t create your account from here. Try again in a minute, or{" "}
          <a href={registerUrl} className="font-semibold underline underline-offset-2">
            sign up in the app
          </a>
          .
        </p>
      ),
    );
  }

  if (status === "done") {
    return (
      <CheckInbox
        email={values.email.trim()}
        className={className}
        onRestart={() => {
          // The button that was pressed has gone. Put the focus where the change is made.
          flushSync(() => setStatus("idle"));
          formRef.current?.querySelector<HTMLInputElement>('[name="email"]')?.focus();
        }}
      />
    );
  }

  const busy = status === "sending";
  return (
    <form ref={formRef} method="post" onSubmit={onSubmit} noValidate className={cn(card, "grid gap-5", className)}>
      {problem && (
        <Alert ref={problemRef} variant="destructive" className="border-destructive/30">
          <CircleAlert aria-hidden />
          <AlertDescription>{problem}</AlertDescription>
        </Alert>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" autoComplete="name" maxLength={255} {...field("name")} />
        <Field label="Email" type="email" inputMode="email" autoComplete="email" maxLength={254} {...field("email")} />
        <Field label="Phone" optional type="tel" inputMode="tel" autoComplete="tel" maxLength={40} {...field("phone")} />
        <Field label="Company" optional autoComplete="organization" maxLength={255} {...field("company")} />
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
        className="w-full px-4 aria-disabled:pointer-events-none aria-disabled:opacity-50"
      >
        {busy && <LoaderCircle className="animate-spin" aria-hidden />}
        {busy ? "Creating your account…" : "Create my free account"}
        {!busy && <ArrowRight className="hidden xs:block" aria-hidden />}
      </Button>
      <SmallPrint />
    </form>
  );
}

function SmallPrint() {
  return (
    <>
      <p className="text-center text-[0.8125rem] leading-relaxed text-night-500">
        No card needed. We&apos;ll email you a link to create your password. See our{" "}
        <Link href="/privacy" className="font-medium text-brand-700 underline underline-offset-2">
          privacy policy
        </Link>{" "}
        and{" "}
        <Link href="/terms" className="font-medium text-brand-700 underline underline-offset-2">
          terms
        </Link>
        .
      </p>
      <p className="border-t border-mist-200 pt-5 text-center text-sm text-night-600">
        Already have an account?{" "}
        <a href={signInUrl} className="font-semibold text-brand-700 underline underline-offset-2">
          Sign in
        </a>
      </p>
    </>
  );
}

function CheckInbox({ email, className, onRestart }: { email: string; className?: string; onRestart: () => void }) {
  const headingRef = React.useRef<HTMLHeadingElement>(null);
  const [resend, setResend] = React.useState<"idle" | "sending" | "sent" | "failed">("idle");
  const resendOff = resend === "sending" || resend === "sent";

  React.useEffect(() => headingRef.current?.focus(), []);

  return (
    <div className={cn(card, "flex flex-col items-start gap-4", className)}>
      <span className="grid size-12 place-items-center rounded-full bg-success-50 text-success-600">
        <MailCheck className="size-6" aria-hidden />
      </span>
      <h3 ref={headingRef} tabIndex={-1} className="font-display text-display-4 font-bold outline-none">
        Check your inbox
      </h3>
      <p className="text-night-600">
        If <span className="font-semibold break-all text-night-950">{email}</span> can be used for a new account, look
        for an email with a link to create your password. The link works once, and is normally valid for 48 hours.
      </p>
      <p className="text-night-600">
        No email after a few minutes? Check your spam folder. If you already have an account, sign in instead.
      </p>
      {/* Above the buttons so it stays on screen, and in the page from the start so screen readers hear it. */}
      <p role="status" className="text-sm text-night-600 empty:sr-only">
        {resend === "sent" && "Request received. If that address is waiting for a link, look for a new email."}
        {resend === "failed" && "That didn't work. Wait a minute, then try again."}
      </p>
      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <a href={signInUrl}>Sign in</a>
        </Button>
        <Button
          variant="outline"
          aria-disabled={resendOff || undefined}
          className="aria-disabled:pointer-events-none aria-disabled:opacity-50"
          onClick={async () => {
            if (resendOff) return;
            setResend("sending");
            setResend((await resendLink(email)) ? "sent" : "failed");
          }}
        >
          {resend === "sending" ? "Requesting…" : "Request the link again"}
        </Button>
        <Button variant="ghost" onClick={onRestart}>
          Use a different email
        </Button>
      </div>
    </div>
  );
}
