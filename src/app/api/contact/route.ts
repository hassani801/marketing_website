import { NextResponse } from "next/server";
import {
  validateContactPayload,
  type ContactPayload,
} from "@/lib/contact-validation";

const DELIVERY_FAILED =
  "We could not send your inquiry from this page. Your text is still here. Please send it by WhatsApp or email with the buttons below.";

export async function POST(request: Request) {
  let body: Partial<ContactPayload>;

  try {
    const parsed: unknown = await request.json();
    if (typeof parsed !== "object" || parsed === null) throw new Error("not an object");
    body = parsed as Partial<ContactPayload>;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Something went wrong with the form. Please reload the page and try again." },
      { status: 400 }
    );
  }

  // Silently accept honeypot triggers without leaking spam-trap behavior
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, referenceId: "CD-RECEIVED" });
  }

  const validation = validateContactPayload(body);
  if (!validation.valid) {
    return NextResponse.json(
      { ok: false, message: "Please check the highlighted fields.", errors: validation.errors },
      { status: 400 }
    );
  }

  // Never confirm an inquiry that nobody will receive.
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error("[contact] CONTACT_WEBHOOK_URL is not set: the inquiry was not delivered.");
    return NextResponse.json({ ok: false, undelivered: true, message: DELIVERY_FAILED }, { status: 503 });
  }

  const referenceId = `CD-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        referenceId,
        submittedAt: new Date().toISOString(),
        ...validation.sanitized,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!upstream.ok) throw new Error(`webhook answered ${upstream.status}`);
  } catch (error) {
    console.error("[contact] delivery failed:", error);
    return NextResponse.json({ ok: false, undelivered: true, message: DELIVERY_FAILED }, { status: 502 });
  }

  return NextResponse.json({ ok: true, referenceId });
}
