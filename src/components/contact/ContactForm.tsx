"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { BRAND } from "@/data/brand";
import { CONTACT_TOPICS } from "@/data/contact";
import {
  validateContactPayload,
  type ContactFieldErrors,
  type ContactFields,
} from "@/lib/contact-validation";
import { ActionButton } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const EMPTY: ContactFields = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  detail: "",
  budget: "",
  message: "",
};
const FIELD_ORDER: Array<keyof ContactFields> = ["subject", "detail", "budget", "name", "email", "phone", "message"];

const chip = (selected: boolean) =>
  cn(
    "block cursor-pointer rounded-[2px] border px-4 py-2.5 text-[15px] transition-colors",
    "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#2FBEA0]",
    selected ? "border-white bg-white text-[#0E1B32]" : "border-white/10 bg-white/10 text-white hover:bg-white/20"
  );

const control = (invalid: boolean) =>
  cn(
    "mt-2 w-full rounded-[2px] border bg-white/[0.06] px-4 py-3 text-base text-white transition-colors placeholder:text-white/55 focus:bg-white/10 focus:outline-none",
    invalid ? "border-red-400 focus:border-red-300" : "border-white/25 focus:border-[#2FBEA0]"
  );

/** The inquiry as plain text, for the WhatsApp and email fallbacks. */
function asText(v: ContactFields) {
  const head = [
    `Name: ${v.name}`,
    `Email: ${v.email}`,
    v.phone && `Phone: ${v.phone}`,
    `Topic: ${v.subject}${v.detail ? ` (${v.detail})` : ""}`,
    v.budget && `Budget: ${v.budget}`,
  ].filter(Boolean);
  return `${head.join("\n")}\n\n${v.message}`;
}

function ErrorText({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-1.5 text-[13px] font-medium text-red-300">
      {children}
    </p>
  );
}

export function ContactForm({ initialSubject = "" }: { initialSubject?: string }) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<ContactFields>({
    ...EMPTY,
    subject: CONTACT_TOPICS.some((t) => t.value === initialSubject) ? initialSubject : "",
  });
  const [website, setWebsite] = useState(""); // honeypot
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [notice, setNotice] = useState<{ text: string; undelivered: boolean } | null>(null);
  const [referenceId, setReferenceId] = useState("");

  // The confirmation is much shorter than the form, so bring it into view.
  useEffect(() => {
    if (status !== "success") return;
    successRef.current?.focus({ preventScroll: true });
    successRef.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }, [status]);

  const topic = CONTACT_TOPICS.find((t) => t.value === values.subject);

  const set = (field: keyof ContactFields, value: string) => {
    setValues((prev) => ({
      ...prev,
      // the follow-up answers belong to the previous topic
      ...(field === "subject" && value !== prev.subject ? { detail: "", budget: "" } : null),
      [field]: value,
    }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const showErrors = (next: ContactFieldErrors, text: string) => {
    setErrors(next);
    setNotice({ text, undelivered: false });
    const first = FIELD_ORDER.find((f) => next[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;
    setNotice(null);

    const validation = validateContactPayload(values);
    if (!validation.valid) {
      showErrors(validation.errors, "Please check the highlighted fields.");
      return;
    }

    setErrors({});
    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...validation.sanitized, website }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        referenceId?: string;
        undelivered?: boolean;
        errors?: ContactFieldErrors;
      };
      if (response.ok && data.ok) {
        setReferenceId(data.referenceId ?? "");
        setValues(EMPTY);
        setStatus("success");
        return;
      }
      setStatus("idle");
      if (data.errors) showErrors(data.errors, data.message ?? "Please check the highlighted fields.");
      else setNotice({ text: data.message ?? "Your inquiry was not sent. Please try again.", undelivered: true });
    } catch {
      setStatus("idle");
      setNotice({
        text: "We could not reach our server. Your text is still here. Please try again, or send it by WhatsApp or email.",
        undelivered: true,
      });
    }
  };

  if (status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="outline-none rounded-[2px] bg-[#0E1B32] p-8 text-white sm:p-10 lg:p-12">
        <CheckCircle2 className="h-9 w-9 text-[#2FBEA0]" strokeWidth={1.6} aria-hidden="true" />
        <h2 className="mt-6 text-[28px] leading-[1.1] text-white sm:text-[32px]">
          <span className="display-sans block">Thank you.</span>
          <span className="display-serif block">Your inquiry is with us.</span>
        </h2>
        <p className="mt-5 max-w-[460px] text-[16px] leading-[1.6] text-white/75">
          We read it and reply by email{referenceId && <>. Your reference is <strong className="font-medium text-white">{referenceId}</strong></>}.
          If it is urgent, message us on{" "}
          <a href={BRAND.contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[#2FBEA0]">
            WhatsApp
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 cursor-pointer rounded-[2px] border border-white/25 px-4 py-2.5 text-[15px] text-white transition-colors hover:border-white hover:bg-white hover:text-[#0E1B32]"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  const describedBy = (field: keyof ContactFields) => (errors[field] ? `${uid}-${field}-error` : undefined);
  const error = (field: keyof ContactFields) =>
    errors[field] && <ErrorText id={`${uid}-${field}-error`}>{errors[field]}</ErrorText>;
  const label = "block text-[15px] font-medium text-white";
  const optional = <span className="font-normal text-white/60"> (optional)</span>;

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-label="Inquiry form"
      className="rounded-[2px] bg-[#0E1B32] p-6 text-white shadow-[0_40px_80px_-40px_rgba(14,27,50,0.55)] sm:p-10 lg:p-12"
    >
      <h2 className="text-[28px] leading-[1.1] text-white sm:text-[32px]">
        <span className="display-sans block">Tell us what you</span>
        <span className="display-serif block">need help with.</span>
      </h2>
      <p className="mt-4 text-[16px] leading-[1.55] text-white/70">
        Choose a topic and describe your situation. We reply with an honest first assessment and the next step.
      </p>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Leave this field empty</label>
        <input
          id={`${uid}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <fieldset className="mt-8" aria-describedby={describedBy("subject")}>
        <legend className={label}>What is it about?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {CONTACT_TOPICS.map((t) => (
            <label key={t.value} className="relative">
              <input
                type="radio"
                name="subject"
                value={t.value}
                checked={values.subject === t.value}
                onChange={() => set("subject", t.value)}
                className="peer sr-only"
              />
              <span className={chip(values.subject === t.value)}>{t.label}</span>
            </label>
          ))}
        </div>
        {error("subject")}
      </fieldset>

      {topic?.detail && (
        <div className={cn("mt-6 grid grid-cols-1 gap-5", topic.askBudget && "sm:grid-cols-2")}>
          <div>
            <label htmlFor={`${uid}-detail`} className={label}>
              {topic.detail.label}
              {optional}
            </label>
            <select
              id={`${uid}-detail`}
              name="detail"
              value={values.detail}
              onChange={(e) => set("detail", e.target.value)}
              aria-invalid={Boolean(errors.detail)}
              aria-describedby={describedBy("detail")}
              className={cn(control(Boolean(errors.detail)), "[&>option]:bg-[#0E1B32]")}
            >
              <option value="">Please choose</option>
              {topic.detail.options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
            {error("detail")}
          </div>
          {topic.askBudget && (
            <div>
              <label htmlFor={`${uid}-budget`} className={label}>
                Estimated budget{optional}
              </label>
              <input
                id={`${uid}-budget`}
                name="budget"
                type="text"
                value={values.budget}
                onChange={(e) => set("budget", e.target.value)}
                placeholder="e.g. USD 1,000"
                aria-invalid={Boolean(errors.budget)}
                aria-describedby={describedBy("budget")}
                className={control(Boolean(errors.budget))}
              />
              {error("budget")}
            </div>
          )}
        </div>
      )}

      <div className="mt-6">
        <label htmlFor={`${uid}-name`} className={label}>Name</label>
        <input
          id={`${uid}-name`}
          name="name"
          type="text"
          autoComplete="name"
          required
          value={values.name}
          onChange={(e) => set("name", e.target.value)}
          placeholder="Your full name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={describedBy("name")}
          className={control(Boolean(errors.name))}
        />
        {error("name")}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-email`} className={label}>Email</label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            placeholder="name@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
            className={control(Boolean(errors.email))}
          />
          {error("email")}
        </div>
        <div>
          <label htmlFor={`${uid}-phone`} className={label}>WhatsApp or phone{optional}</label>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            placeholder="With country code"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy("phone")}
            className={control(Boolean(errors.phone))}
          />
          {error("phone")}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor={`${uid}-message`} className={label}>Your situation</label>
        <p id={`${uid}-message-hint`} className="mt-1 text-[14px] leading-[1.5] text-white/65">
          {topic?.hint ?? "What do you have today, and what would you like to change?"}
        </p>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={(e) => set("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={cn(`${uid}-message-hint`, describedBy("message"))}
          className={cn(control(Boolean(errors.message)), "resize-y")}
        />
        {error("message")}
      </div>

      {notice && (
        <div role="alert" className="mt-6 rounded-[2px] bg-red-50 p-4 text-[15px] leading-[1.5] text-red-900">
          <p className="flex items-start gap-3">
            <AlertCircle className="mt-1 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
            {notice.text}
          </p>
          {notice.undelivered && (
            <p className="mt-3 flex flex-wrap gap-2 pl-7">
              <a
                href={`${BRAND.contact.whatsappHref}?text=${encodeURIComponent(asText(values))}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[2px] bg-[#0E1B32] px-4 py-2 text-white hover:bg-[#1B3052]"
              >
                Send by WhatsApp
              </a>
              <a
                href={`${BRAND.contact.emailHref}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(asText(values))}`}
                className="rounded-[2px] border border-[#0E1B32] px-4 py-2 text-[#0E1B32] hover:bg-white"
              >
                Send by email
              </a>
            </p>
          )}
        </div>
      )}

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[300px] text-[13px] leading-relaxed text-white/65">
          We use your details only to answer this inquiry. Never send passwords or login codes.
        </p>
        <ActionButton type="submit" variant="primary-dark" size="lg" disabled={status === "submitting"} showArrow={status !== "submitting"}>
          {status === "submitting" ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending
            </span>
          ) : (
            "Send inquiry"
          )}
        </ActionButton>
      </div>
    </form>
  );
}
