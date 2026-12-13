export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  /** Optional honeypot field — should always remain empty for real users */
  website?: string;
}

export type ContactFieldErrors = Partial<
  Record<"name" | "email" | "subject" | "message", string>
>;

export interface ContactValidationResult {
  valid: boolean;
  errors: ContactFieldErrors;
  sanitized: {
    name: string;
    email: string;
    subject: string;
    message: string;
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactPayload(
  payload: Partial<ContactPayload>
): ContactValidationResult {
  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const subject =
    typeof payload.subject === "string" ? payload.subject.trim() : "";
  const message =
    typeof payload.message === "string" ? payload.message.trim() : "";

  const errors: ContactFieldErrors = {};

  if (!name) {
    errors.name = "Please enter your name.";
  } else if (name.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  } else if (name.length > 120) {
    errors.name = "Name must be 120 characters or fewer.";
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(email) || email.length > 180) {
    errors.email = "Please enter a valid email address.";
  }

  if (!subject) {
    errors.subject = "Please provide a subject for your inquiry.";
  } else if (subject.length < 3) {
    errors.subject = "Subject must be at least 3 characters.";
  } else if (subject.length > 160) {
    errors.subject = "Subject must be 160 characters or fewer.";
  }

  if (!message) {
    errors.message = "Please enter your message.";
  } else if (message.length < 15) {
    errors.message =
      "Please share a few more details (at least 15 characters).";
  } else if (message.length > 3000) {
    errors.message = "Message must be 3,000 characters or fewer.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: { name, email, subject, message },
  };
}
