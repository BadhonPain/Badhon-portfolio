"use client";

import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { contactConfig } from "@/data/contact";
import { cn } from "@/lib/utils";

type FormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) errors.name = "Name is required.";
  else if (name.length < 2) errors.name = "Please enter your full name.";

  if (!email) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = "Please enter a valid email address.";

  if (!subject) errors.subject = "Subject is required.";
  else if (subject.length < 3) errors.subject = "Please enter a short subject.";

  if (!message) errors.message = "Message is required.";
  else if (message.length < 10)
    errors.message = "Please include a bit more detail in your message.";

  return errors;
}

function buildMailtoHref(values: FormValues): string {
  const subject = encodeURIComponent(values.subject.trim());
  const body = encodeURIComponent(
    `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`,
  );
  return `mailto:${contactConfig.email}?subject=${subject}&body=${body}`;
}

type InputProps = {
  id: string;
  label: string;
  name: keyof FormValues;
  type?: "text" | "email";
  value: string;
  error?: string;
  autoComplete?: string;
  onChange: (name: keyof FormValues, value: string) => void;
};

function FieldLabel({
  htmlFor,
  children,
}: {
  htmlFor: string;
  children: string;
}) {
  return (
    <label htmlFor={htmlFor} className="text-sm font-medium text-foreground">
      {children}
    </label>
  );
}

function InputField({
  id,
  label,
  name,
  type = "text",
  value,
  error,
  autoComplete,
  onChange,
}: InputProps) {
  const errorId = `${id}-error`;
  return (
    <div className="space-y-2">
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(event) => onChange(name, event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          "min-h-11 w-full rounded-md border bg-background px-4 py-2.5 text-sm text-foreground transition-[border-color,background-color] duration-150 placeholder:text-muted/70",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          error
            ? "border-red-400/60"
            : "border-border hover:border-accent/30 focus-visible:border-accent/50",
        )}
        placeholder={label}
      />
      {error ? (
        <p id={errorId} role="alert" className="text-sm text-red-300">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<{
    type: "idle" | "error" | "ready";
    message: string;
  }>({ type: "idle", message: "" });

  function handleChange(name: keyof FormValues, value: string) {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
    if (status.type !== "idle") {
      setStatus({ type: "idle", message: "" });
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus({
        type: "error",
        message: "Please fix the highlighted fields before continuing.",
      });
      return;
    }

    // No delivery backend is configured. Open a real mail draft instead of
    // claiming the message was sent.
    const mailtoHref = buildMailtoHref(values);
    window.location.href = mailtoHref;
    setStatus({
      type: "ready",
      message:
        "Your email draft was opened in your mail app. Message delivery happens there (no server-side submission is configured).",
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-sm border border-border/80 bg-surface-raised/70 p-6 sm:p-7"
      noValidate
    >
      <div className="space-y-2">
        <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
          Message
        </p>
        <h3 className="text-xl sm:text-2xl">Send a note</h3>
        <p className="text-sm leading-6 text-muted">
          Fill out the form and I&apos;ll receive it through your email app.
          Direct message delivery from this site requires a configured backend.
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <InputField
          id="contact-name"
          label="Name"
          name="name"
          value={values.name}
          error={errors.name}
          autoComplete="name"
          onChange={handleChange}
        />
        <InputField
          id="contact-email"
          label="Email"
          name="email"
          type="email"
          value={values.email}
          error={errors.email}
          autoComplete="email"
          onChange={handleChange}
        />
      </div>

      <div className="mt-4 space-y-4">
        <InputField
          id="contact-subject"
          label="Subject"
          name="subject"
          value={values.subject}
          error={errors.subject}
          onChange={handleChange}
        />

        <div className="space-y-2">
          <FieldLabel htmlFor="contact-message">Message</FieldLabel>
          <textarea
            id="contact-message"
            name="message"
            value={values.message}
            onChange={(event) => handleChange("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "contact-message-error" : undefined
            }
            rows={6}
            placeholder="Tell me what you have in mind"
            className={cn(
              "w-full rounded-md border bg-background px-4 py-3 text-sm leading-6 text-foreground transition-[border-color,background-color] duration-150 placeholder:text-muted/70",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              errorClass(errors.message),
            )}
          />
          {errors.message ? (
            <p
              id="contact-message-error"
              role="alert"
              className="text-sm text-red-300"
            >
              {errors.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-transparent bg-accent px-5 py-2.5 text-sm font-medium text-background transition-[background-color,border-color,color,opacity] duration-150 hover:bg-accent/90 active:bg-accent/85"
        >
          <Send className="size-4" aria-hidden="true" />
          <span>Open email draft</span>
        </button>

        <a
          href={`mailto:${contactConfig.email}`}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium break-all text-muted transition-colors duration-150 hover:text-foreground"
        >
          <Mail className="size-4 shrink-0" aria-hidden="true" />
          <span>{contactConfig.email}</span>
        </a>
      </div>

      <div className="mt-4 min-h-6" aria-live="polite">
        {status.message ? (
          <p
            className={cn(
              "text-sm leading-6",
              status.type === "error" ? "text-red-300" : "text-muted",
            )}
          >
            {status.message}
          </p>
        ) : null}
      </div>

      <p className="mt-4 text-xs leading-5 text-muted">
        Note: this form does not send messages automatically. It opens a draft
        in your email application using the address you provide.
      </p>
    </form>
  );
}

function errorClass(error?: string): string {
  return error
    ? "border-red-400/60"
    : "border-border hover:border-accent/30 focus-visible:border-accent/50";
}
