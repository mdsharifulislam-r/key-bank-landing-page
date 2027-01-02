"use client";

import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import type { SectionData } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Copy = SectionData<"contact-form">;
type Field = "name" | "email" | "phone" | "message";
type Values = Record<Field, string>;

const EMPTY: Values = { name: "", email: "", phone: "", message: "" };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[\d\s()-]{6,25}$/;

function validate(values: Values, copy: Copy): Partial<Record<Field, string>> {
  const errors: Partial<Record<Field, string>> = {};
  if (!values.name.trim()) errors.name = copy.requiredError;
  if (!values.email.trim()) errors.email = copy.requiredError;
  else if (!EMAIL.test(values.email.trim())) errors.email = copy.emailError;
  if (values.phone.trim() && !PHONE.test(values.phone.trim())) errors.phone = copy.phoneError;
  if (!values.message.trim()) errors.message = copy.requiredError;
  else if (values.message.trim().length < 10) errors.message = copy.messageError;
  return errors;
}

export function ContactForm({ copy, locale }: { copy: Copy; locale: Locale }) {
  const id = useId();
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [formError, setFormError] = useState("");

  const update = (field: Field, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");
    const found = validate(values, copy);
    setErrors(found);
    const first = (Object.keys(found) as Field[])[0];
    if (first) {
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          message: values.message.trim(),
          locale,
          website,
        }),
      });
      if (response.ok) {
        setStatus("sent");
        setValues(EMPTY);
        return;
      }
      const data = (await response.json().catch(() => ({}))) as { errors?: Record<string, string> };
      if (response.status === 400 && data.errors) {
        const mapped: Partial<Record<Field, string>> = {};
        if (data.errors.email) mapped.email = copy.emailError;
        if (data.errors.phone) mapped.phone = copy.phoneError;
        if (data.errors.message) mapped.message = copy.messageError;
        if (data.errors.name) mapped.name = copy.requiredError;
        setErrors(mapped);
        if (Object.keys(mapped).length === 0) setFormError(copy.failedError);
      } else {
        setFormError(response.status === 429 ? copy.tooManyError : copy.failedError);
      }
      setStatus("idle");
    } catch {
      setFormError(copy.failedError);
      setStatus("idle");
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-center rounded-3xl border border-navy/5 bg-white p-8 text-center shadow-card sm:p-10">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-cream text-primary-700">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </span>
        <h2 className="mt-5 font-heading text-2xl font-bold text-navy">{copy.successTitle}</h2>
        <p className="mt-3 max-w-md text-sm leading-6 text-navy/70">{copy.successBody}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-primary-700 underline-offset-4 hover:underline"
        >
          {copy.sendAnother}
        </button>
      </div>
    );
  }

  const input = (field: Field) =>
    cn(
      "w-full rounded-2xl border bg-white px-4 text-[15px] text-navy outline-none transition placeholder:text-navy/35 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/15",
      errors[field] ? "border-red-400" : "border-navy/12",
    );

  const label = (field: Field, text: string, optional?: boolean) => (
    <label htmlFor={`${id}-${field}`} className="mb-1.5 flex items-baseline justify-between gap-2 text-sm font-semibold text-navy">
      {text}
      {optional ? <span className="text-xs font-normal text-navy/50">{copy.optional}</span> : null}
    </label>
  );

  const error = (field: Field) =>
    errors[field] ? (
      <p id={`${id}-${field}-error`} className="mt-1.5 text-sm font-medium text-red-600">
        {errors[field]}
      </p>
    ) : null;

  const describedBy = (field: Field) => (errors[field] ? `${id}-${field}-error` : undefined);

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="relative rounded-3xl border border-navy/5 bg-white p-6 shadow-card sm:p-8"
      aria-labelledby={`${id}-title`}
    >
      <h2 id={`${id}-title`} className="font-heading text-2xl font-bold text-navy">
        {copy.title}
      </h2>
      <p className="mt-2 text-sm leading-6 text-navy/70">{copy.description}</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          {label("name", copy.nameLabel)}
          <input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            maxLength={100}
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy("name")}
            className={cn(input("name"), "min-h-12")}
          />
          {error("name")}
        </div>
        <div>
          {label("email", copy.emailLabel)}
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            dir="ltr"
            inputMode="email"
            autoComplete="email"
            maxLength={150}
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy("email")}
            className={cn(input("email"), "min-h-12")}
          />
          {error("email")}
        </div>
        <div>
          {label("phone", copy.phoneLabel, true)}
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            dir="ltr"
            inputMode="tel"
            autoComplete="tel"
            maxLength={25}
            placeholder="+971 50 123 4567"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={describedBy("phone")}
            className={cn(input("phone"), "min-h-12")}
          />
          {error("phone")}
        </div>
        <div className="sm:col-span-2">
          {label("message", copy.messageLabel)}
          <textarea
            id={`${id}-message`}
            name="message"
            rows={6}
            maxLength={5000}
            placeholder={copy.messagePlaceholder}
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={describedBy("message")}
            className={cn(input("message"), "resize-y py-3 leading-6")}
          />
          {error("message")}
        </div>
      </div>

      {/* Hidden from people; bots that fill every field are dropped by the API. */}
      <div aria-hidden="true" className="absolute -start-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-website`}>Website</label>
        <input
          id={`${id}-website`}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      {formError ? (
        <p role="alert" className="mt-5 rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {formError}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "sending"}
        className="hover-lift mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary-500 px-6 text-sm font-semibold text-navy shadow-glow transition hover:bg-primary-400 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {status === "sending" ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
        )}
        {status === "sending" ? copy.sending : copy.button}
      </button>
      <p className="mt-4 text-xs leading-5 text-navy/55">{copy.privacy}</p>
    </form>
  );
}
