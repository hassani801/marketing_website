"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, RotateCcw } from "lucide-react";
import { BRAND } from "@/data/brand";
import {
  validateContactPayload,
  type ContactFieldErrors,
} from "@/lib/contact-validation";
import { ActionButton } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const SUGGESTED_SUBJECTS = [
  "eBay Store Management",
  "Google AdSense Asset Management",
  "Upcoming Digital Assets",
  "General Inquiry",
];

interface ContactFormProps {
  initialSubject?: string;
}

export function ContactForm({ initialSubject = "" }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");

  const clearFieldError = (field: keyof ContactFieldErrors) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerMessage("");

    const validation = validateContactPayload({
      name,
      email,
      subject,
      message,
      website,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      setStatus("error");
      setServerMessage("Please correct the highlighted fields below.");
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: validation.sanitized.name,
          email: validation.sanitized.email,
          subject: validation.sanitized.subject,
          message: validation.sanitized.message,
          website,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        referenceId?: string;
        errors?: ContactFieldErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        }
        setStatus("error");
        setServerMessage(
          data.message ||
            "We could not submit your inquiry right now. Please try again or contact us directly."
        );
        return;
      }

      setStatus("success");
      setReferenceId(data.referenceId || "");
      setServerMessage(
        data.message || "Thank you. Your inquiry has been received."
      );
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setWebsite("");
    } catch {
      setStatus("error");
      setServerMessage(
        `Unable to reach our server right now. You may email ${BRAND.contact.email} or call ${BRAND.contact.phoneDisplay} directly.`
      );
    }
  };

  const handleReset = () => {
    setStatus("idle");
    setServerMessage("");
    setReferenceId("");
    setErrors({});
  };

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-[2px] border border-[#1A9D8D]/40 bg-[#0E1B32] p-8 text-white sm:p-10"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2FBEA0]/15 text-[#2FBEA0]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>

        <p className="mt-6 text-[14px] font-medium text-[#2FBEA0]">
          Inquiry Logged {referenceId ? `— ${referenceId}` : ""}
        </p>

        <h2 className="mt-2 text-2xl font-medium tracking-[-0.025em] text-white sm:text-3xl">
          Thank you for reaching out.
        </h2>

        <p className="mt-4 text-sm leading-relaxed text-[#B8C5D6] sm:text-base">
          {serverMessage}
        </p>

        <p className="mt-4 text-xs leading-relaxed text-[#B8C5D6]/85">
          For urgent follow-up, you can also reach {BRAND.legalName} directly at{" "}
          <a
            href={BRAND.contact.phoneHref}
            className="font-medium text-[#2FBEA0] underline-offset-4 hover:underline"
          >
            {BRAND.contact.phoneDisplay}
          </a>{" "}
          or{" "}
          <a
            href={BRAND.contact.emailHref}
            className="font-medium text-[#2FBEA0] underline-offset-4 hover:underline"
          >
            {BRAND.contact.email}
          </a>
          .
        </p>

        <div className="mt-8">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex cursor-pointer items-center gap-2 rounded-[2px] border border-white/25 px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:border-white hover:bg-white hover:text-[#0E1B32]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Send Another Inquiry</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Crestora Digital inquiry form"
      className="rounded-[2px] bg-[#0E1B32] p-7 text-white shadow-[0_40px_80px_-40px_rgba(14,27,50,0.55)] sm:p-10 lg:p-12"
    >
      <div>
        <h2 className="text-[28px] leading-[1.1] text-white sm:text-[32px]">
          <span className="display-sans block">Tell us about</span>
          <span className="display-serif block">your digital asset goals.</span>
        </h2>
        <p className="mt-4 text-[16px] text-white/70">
          An honest assessment and one direct point of contact.
        </p>
      </div>

      {/* Form-level error alert */}
      {status === "error" && serverMessage && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-[2px] border border-red-300 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
          <span>{serverMessage}</span>
        </div>
      )}

      {/* Hidden Honeypot */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      {/* Quick Subject Selector Chips */}
      <div className="mt-6">
        <span className="block text-[15px] font-medium text-white">
          Quick Topic
        </span>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {SUGGESTED_SUBJECTS.map((topic) => {
            const selected = subject === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => {
                  setSubject(topic);
                  clearFieldError("subject");
                }}
                className={cn(
                  "cursor-pointer rounded-[2px] border px-4 py-2.5 text-[15px] transition-colors",
                  selected
                    ? "border-white bg-white text-[#0E1B32]"
                    : "border-white/10 bg-white/10 text-white hover:bg-white/20"
                )}
              >
                {topic}
              </button>
            );
          })}
        </div>
      </div>

      {/* Name + Email Row */}
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-[15px] font-medium text-white"
          >
            Name <span className="text-[#2FBEA0]" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              clearFieldError("name");
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder="Your full name"
            className={cn(
              "mt-2 w-full rounded-[2px] border bg-white/[0.06] px-4 py-3 text-base text-white placeholder:text-white/40 transition-colors focus:bg-white/10 focus:outline-none",
              errors.name
                ? "border-red-400 focus:border-red-300"
                : "border-white/15 focus:border-[#2FBEA0]"
            )}
          />
          {errors.name && (
            <p
              id="contact-name-error"
              className="mt-1.5 text-[13px] font-medium text-red-300"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-[15px] font-medium text-white"
          >
            Email <span className="text-[#2FBEA0]" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              clearFieldError("email");
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            placeholder="you@company.com"
            className={cn(
              "mt-2 w-full rounded-[2px] border bg-white/[0.06] px-4 py-3 text-base text-white placeholder:text-white/40 transition-colors focus:bg-white/10 focus:outline-none",
              errors.email
                ? "border-red-400 focus:border-red-300"
                : "border-white/15 focus:border-[#2FBEA0]"
            )}
          />
          {errors.email && (
            <p
              id="contact-email-error"
              className="mt-1.5 text-[13px] font-medium text-red-300"
            >
              {errors.email}
            </p>
          )}
        </div>
      </div>

      {/* Subject */}
      <div className="mt-5">
        <label
          htmlFor="contact-subject"
          className="block text-[15px] font-medium text-white"
        >
          Subject <span className="text-[#2FBEA0]" aria-hidden="true">*</span>
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          value={subject}
          onChange={(event) => {
            setSubject(event.target.value);
            clearFieldError("subject");
          }}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={
            errors.subject ? "contact-subject-error" : undefined
          }
          placeholder="How can Crestora Digital help?"
          className={cn(
            "mt-2 w-full rounded-[2px] border bg-white/[0.06] px-4 py-3 text-base text-white placeholder:text-white/40 transition-colors focus:bg-white/10 focus:outline-none",
            errors.subject
              ? "border-red-400 focus:border-red-300"
              : "border-white/15 focus:border-[#2FBEA0]"
          )}
        />
        {errors.subject && (
          <p
            id="contact-subject-error"
            className="mt-1.5 text-[13px] font-medium text-red-300"
          >
            {errors.subject}
          </p>
        )}
      </div>

      {/* Message */}
      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="block text-[15px] font-medium text-white"
        >
          Message <span className="text-[#2FBEA0]" aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
            clearFieldError("message");
          }}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
          placeholder="Share the service category you are exploring (eBay Store Management, Google AdSense, or Upcoming Digital Assets) and any relevant context."
          className={cn(
            "mt-2 w-full resize-y rounded-[2px] border bg-white/[0.06] px-4 py-3 text-base text-white placeholder:text-white/40 transition-colors focus:bg-white/10 focus:outline-none",
            errors.message
              ? "border-red-400 focus:border-red-300"
              : "border-white/15 focus:border-[#2FBEA0]"
          )}
        />
        {errors.message && (
          <p
            id="contact-message-error"
            className="mt-1.5 text-[13px] font-medium text-red-300"
          >
            {errors.message}
          </p>
        )}
      </div>

      {/* Submit Action */}
      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] leading-relaxed text-white/60">
          Your details are used solely to respond to your inquiry.
        </p>

        <ActionButton
          type="submit"
          variant="primary-dark"
          size="lg"
          disabled={status === "submitting"}
          showArrow={status !== "submitting"}
        >
          {status === "submitting" ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending Inquiry...</span>
            </span>
          ) : (
            "Send Inquiry"
          )}
        </ActionButton>
      </div>
    </form>
  );
}
