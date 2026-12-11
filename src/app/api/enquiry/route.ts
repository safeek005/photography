import { NextResponse } from "next/server";

export interface EnquiryPayload {
  fullName: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  service: string;
  budget?: string;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+]?[\d\s().-]{7,20}$/;

function validatePayload(body: Partial<EnquiryPayload>): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!body.fullName || body.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }
  if (!body.email || !EMAIL_REGEX.test(body.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!body.phone || !PHONE_REGEX.test(body.phone.trim())) {
    errors.phone = "Please enter a valid phone number (7–20 digits).";
  }
  if (!body.eventType || !body.eventType.trim()) {
    errors.eventType = "Please select your celebration type.";
  }
  if (!body.eventDate || !body.eventDate.trim()) {
    errors.eventDate = "Please select an approximate event date.";
  }
  if (!body.eventLocation || body.eventLocation.trim().length < 2) {
    errors.eventLocation = "Please share your event city or venue.";
  }
  if (!body.service || !body.service.trim()) {
    errors.service = "Please choose your preferred photography service.";
  }
  if (!body.message || body.message.trim().length < 10) {
    errors.message = "Please share a few words about your celebration (at least 10 characters).";
  }

  return errors;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<EnquiryPayload>;
    const errors = validatePayload(body);

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted fields before continuing.",
          errors,
        },
        { status: 400 }
      );
    }

    const referenceId = `FF-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;

    // If an external CRM/webhook backend is configured, forward the validated enquiry.
    if (webhookUrl) {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceId,
          submittedAt: new Date().toISOString(),
          ...body,
        }),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "We could not reach the booking server right now. Please try WhatsApp directly so nothing is missed.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        mode: "live",
        referenceId,
        message: "Your enquiry has been received by our studio desk.",
      });
    }

    // No external backend credentials configured — transparently report demo mode.
    return NextResponse.json({
      ok: true,
      mode: "demo",
      referenceId,
      message:
        "Demonstration mode: your enquiry was validated locally and has not been emailed to a live studio inbox. Connect via WhatsApp below to send your details directly.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Invalid request format. Please check your details and try again.",
      },
      { status: 400 }
    );
  }
}
