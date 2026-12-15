import { CONTACT_TOPICS } from "@/data/contact";

export interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  subject: string;
  /** Answer to the follow-up question of the chosen topic */
  detail: string;
  budget: string;
  message: string;
  /** Optional honeypot field, always empty for real users */
  website?: string;
}

export type ContactFields = Omit<ContactPayload, "website">;

export type ContactFieldErrors = Partial<Record<keyof ContactFields, string>>;

export interface ContactValidationResult {
  valid: boolean;
  errors: ContactFieldErrors;
  sanitized: ContactFields;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[\d\s().-]{7,24}$/;

export function validateContactPayload(
  payload: Partial<ContactPayload>
): ContactValidationResult {
  const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
  const sanitized: ContactFields = {
    name: text(payload.name),
    email: text(payload.email),
    phone: text(payload.phone),
    subject: text(payload.subject),
    detail: text(payload.detail),
    budget: text(payload.budget),
    message: text(payload.message),
  };
  const { name, email, phone, subject, detail, budget, message } = sanitized;
  const errors: ContactFieldErrors = {};
  const topic = CONTACT_TOPICS.find((t) => t.value === subject);

  if (!topic) {
    errors.subject = "Please choose what you need help with.";
  } else if (detail && !topic.detail?.options.includes(detail)) {
    errors.detail = "Please choose one of the options.";
  }

  if (name.length < 2) {
    errors.name = "Please enter your name.";
  } else if (name.length > 120) {
    errors.name = "Name must be 120 characters or fewer.";
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(email) || email.length > 180) {
    errors.email = "Please enter a valid email address, like name@example.com.";
  }

  if (phone && !PHONE_PATTERN.test(phone)) {
    errors.phone = "Please enter a valid number with country code, or leave it empty.";
  }

  if (budget.length > 80) {
    errors.budget = "Budget must be 80 characters or fewer.";
  }

  if (!message) {
    errors.message = "Please tell us briefly what you need.";
  } else if (message.length < 15) {
    errors.message = "Please add a few more details (at least 15 characters).";
  } else if (message.length > 3000) {
    errors.message = "Message must be 3,000 characters or fewer.";
  }

  return { valid: Object.keys(errors).length === 0, errors, sanitized };
}
