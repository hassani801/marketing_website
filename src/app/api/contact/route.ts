import { NextResponse } from "next/server";
import {
  validateContactPayload,
  type ContactPayload,
} from "@/lib/contact-validation";

export async function POST(request: Request) {
  let body: Partial<ContactPayload>;

  try {
    body = (await request.json()) as Partial<ContactPayload>;
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Invalid request payload. Please verify your inquiry and try again.",
      },
      { status: 400 }
    );
  }

  // Silently accept honeypot triggers without leaking spam-trap behavior
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json(
      {
        ok: true,
        referenceId: "CD-RECEIVED",
        message: "Thank you. Your inquiry has been received.",
      },
      { status: 200 }
    );
  }

  const validation = validateContactPayload(body);

  if (!validation.valid) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please review the highlighted fields and try again.",
        errors: validation.errors,
      },
      { status: 400 }
    );
  }

  const referenceId = `CD-${Date.now().toString(36).toUpperCase().slice(-6)}`;

  // Optional webhook forwarding if configured in deployment environment
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceId,
          submittedAt: new Date().toISOString(),
          ...validation.sanitized,
        }),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "We could not deliver your inquiry right now. Please email crestoradigital12@gmail.com or call +92 313 5331343 directly.",
          },
          { status: 502 }
        );
      }
    } catch {
      return NextResponse.json(
        {
          ok: false,
          message:
            "We encountered a temporary delivery issue. Please email crestoradigital12@gmail.com or call +92 313 5331343 directly.",
        },
        { status: 502 }
      );
    }
  }

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      message:
        "Thank you for contacting Crestora Digital Pvt Ltd. Your inquiry has been received and logged for review.",
    },
    { status: 200 }
  );
}
