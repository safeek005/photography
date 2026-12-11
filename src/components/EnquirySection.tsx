"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  RotateCcw,
} from "lucide-react";
import {
  BUDGET_RANGES,
  EVENT_TYPES,
  PHOTOGRAPHY_SERVICES,
  SAMPLE_ENQUIRY_PREFILL,
} from "@/data/enquiry";
import { buildWhatsAppUrl, CONTACT_DETAILS, WHATSAPP_CONFIG } from "@/data/site";
import { EditorialReveal } from "./MotionPrimitives";

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  service: string;
  budget: string;
  message: string;
}

const INITIAL_FORM: FormValues = {
  fullName: "",
  email: "",
  phone: "",
  eventType: "",
  eventDate: "",
  eventLocation: "",
  service: "",
  budget: "",
  message: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+]?[\d\s().-]{7,20}$/;

interface SubmissionState {
  mode: "demo" | "live";
  referenceId: string;
  message: string;
}

export function EnquirySection() {
  const [values, setValues] = useState<FormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>(
    {}
  );
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submission, setSubmission] = useState<SubmissionState | null>(null);

  const validateClient = (data: FormValues) => {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};
    if (data.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!EMAIL_REGEX.test(data.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!PHONE_REGEX.test(data.phone.trim())) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (!data.eventType) {
      nextErrors.eventType = "Please select an event type.";
    }
    if (!data.eventDate) {
      nextErrors.eventDate = "Please choose an event date.";
    }
    if (data.eventLocation.trim().length < 2) {
      nextErrors.eventLocation = "Please share your event location.";
    }
    if (!data.service) {
      nextErrors.service = "Please select a preferred service.";
    }
    if (data.message.trim().length < 10) {
      nextErrors.message =
        "Please share a short note about your plans (10+ characters).";
    }
    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (serverError) setServerError(null);
  };

  const handlePrefillSample = () => {
    setValues({ ...SAMPLE_ENQUIRY_PREFILL });
    setErrors({});
    setServerError(null);
  };

  const buildPersonalizedWhatsAppHref = () => {
    const summary = [
      `Hello Frame & Forever,`,
      `Name: ${values.fullName || "Prospective Couple"}`,
      values.eventType ? `Celebration: ${values.eventType}` : null,
      values.eventDate ? `Date: ${values.eventDate}` : null,
      values.eventLocation ? `Location: ${values.eventLocation}` : null,
      values.service ? `Service: ${values.service}` : null,
      values.budget ? `Budget: ${values.budget}` : null,
      values.message ? `Notes: ${values.message}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    return buildWhatsAppUrl(summary);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting || submission) return;

    const clientErrors = validateClient(values);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setServerError("Please complete the highlighted fields to continue.");
      return;
    }

    setIsSubmitting(true);
    setServerError(null);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(
          data.message ?? "Unable to process your enquiry right now."
        );
        return;
      }

      setSubmission({
        mode: data.mode === "live" ? "live" : "demo",
        referenceId: data.referenceId,
        message: data.message,
      });
    } catch {
      setServerError(
        "Network interruption while validating your enquiry. You can retry or reach us directly on WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmission(null);
    setValues(INITIAL_FORM);
    setErrors({});
    setServerError(null);
  };

  const inputBase =
    "w-full border-b border-[#F4F0E9]/25 bg-transparent py-3 text-sm text-[#F4F0E9] placeholder:text-[#B7AA98]/55 transition-colors focus:border-[#C6A77B] focus:outline-none";

  return (
    <section
      id="contact"
      aria-labelledby="enquiry-heading"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#101010] py-24 text-[#F4F0E9] md:py-32"
    >
      {/* Full-Screen Atmospheric Backdrop Photograph */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/story3-1.jpg"
          alt="Candlelit glass conservatory table prepared for an intimate evening celebration"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#101010]/82 backdrop-blur-[2px]"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <EditorialReveal>
              <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#C6A77B]">
                COMMISSION &amp; ENQUIRY
              </p>
              <h2
                id="enquiry-heading"
                className="mt-5 font-serif text-[clamp(2.6rem,5vw,4.5rem)] font-light leading-[1.03] tracking-[-0.015em]"
              >
                Let&apos;s create something
                <span className="block italic text-[#C6A77B]">
                  unforgettable.
                </span>
              </h2>
              <p className="mt-6 max-w-md text-sm font-light leading-[1.85] text-[#F4F0E9]/80 md:text-base">
                Share your dates, city, and celebration vision. We respond to
                every inquiry personally.
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.14}>
              <div className="mt-10 space-y-5 border-t border-[#F4F0E9]/15 pt-8 text-sm">
                <a
                  href={buildPersonalizedWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] max-w-full items-center gap-2.5 border border-[#C6A77B]/55 bg-[#101010]/70 px-4 py-3 text-[10px] font-medium uppercase tracking-[0.16em] text-[#F4F0E9] transition-colors hover:bg-[#C6A77B] hover:text-[#101010] sm:px-6 sm:text-[11px] sm:tracking-[0.22em]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#C6A77B]" />
                  <span className="truncate">
                    WHATSAPP ({WHATSAPP_CONFIG.displayPhone} SAMPLE)
                  </span>
                </a>

                <div className="space-y-3 pt-2 text-xs tracking-[0.14em] text-[#B7AA98] sm:tracking-[0.18em]">
                  <p className="flex items-start gap-2.5">
                    <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C6A77B]" />
                    <a
                      href={`mailto:${CONTACT_DETAILS.email}`}
                      className="break-all transition-colors hover:text-[#F4F0E9]"
                    >
                      {CONTACT_DETAILS.email} (Sample)
                    </a>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <Camera className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C6A77B]" />
                    <Link
                      href={CONTACT_DETAILS.instagramHref}
                      className="break-words transition-colors hover:text-[#F4F0E9]"
                    >
                      {CONTACT_DETAILS.instagramHandle} (Sample Placeholder)
                    </Link>
                  </p>
                  <p className="text-[11px] leading-relaxed text-[#B7AA98]/70">
                    {CONTACT_DETAILS.studioLocation}
                  </p>
                </div>
              </div>
            </EditorialReveal>
          </div>

          {/* Right Enquiry Form */}
          <div className="lg:col-span-7">
            <EditorialReveal delay={0.1}>
              <div className="border border-[#F4F0E9]/15 bg-[#101010]/85 p-6 backdrop-blur-md sm:p-10">
                {submission ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="space-y-6 py-4"
                  >
                    <div className="flex items-center gap-3 text-[#C6A77B]">
                      <CheckCircle2 className="h-5 w-5 shrink-0" />
                      <span className="text-[10px] font-medium uppercase tracking-[0.3em]">
                        {submission.mode === "demo"
                          ? "DEMO MODE CONFIRMATION"
                          : "ENQUIRY DELIVERED"}
                        {" · "}
                        REF {submission.referenceId}
                      </span>
                    </div>

                    <h3 className="font-serif text-3xl font-light text-[#F4F0E9]">
                      {submission.mode === "demo"
                        ? "Enquiry validated in demo mode."
                        : "Thank you for writing to us."}
                    </h3>

                    <p className="text-sm font-light leading-relaxed text-[#B7AA98]">
                      {submission.message}
                    </p>

                    <div className="border border-[#F4F0E9]/12 bg-[#1B1A18]/70 p-4 text-xs leading-relaxed text-[#F4F0E9]/85">
                      <p>
                        <strong className="font-medium">{values.fullName}</strong>{" "}
                        · {values.eventType} · {values.eventDate} ·{" "}
                        {values.eventLocation}
                      </p>
                      <p className="mt-1 text-[#B7AA98]">{values.service}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <a
                        href={buildPersonalizedWhatsAppHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[46px] items-center gap-2.5 bg-[#C6A77B] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.24em] text-[#101010] transition-colors hover:bg-[#F4F0E9]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>SEND VIA WHATSAPP</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex min-h-[46px] items-center gap-2 border border-[#F4F0E9]/25 px-5 py-3 text-[11px] uppercase tracking-[0.22em] text-[#F4F0E9] transition-colors hover:border-[#C6A77B] hover:text-[#C6A77B]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>NEW ENQUIRY</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F4F0E9]/10 pb-4">
                      <p className="text-[10px] uppercase tracking-[0.3em] text-[#B7AA98]">
                        CELEBRATION DETAILS · DEMO WORKFLOW
                      </p>
                      <button
                        type="button"
                        onClick={handlePrefillSample}
                        className="text-[10px] uppercase tracking-[0.24em] text-[#C6A77B] underline-offset-4 hover:text-[#F4F0E9] hover:underline"
                      >
                        Fill Sample Enquiry
                      </button>
                    </div>

                    {serverError && (
                      <div
                        role="alert"
                        className="flex items-start gap-3 border border-amber-400/35 bg-amber-950/35 p-3.5 text-xs leading-relaxed text-amber-200"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                        <span>{serverError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-[10px] uppercase tracking-[0.28em] text-[#B7AA98]"
                        >
                          Full Name *
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="e.g. Aarav & Meera"
                          value={values.fullName}
                          onChange={(e) => handleChange("fullName", e.target.value)}
                          aria-invalid={Boolean(errors.fullName)}
                          className={inputBase}
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs text-amber-300">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-[10px] uppercase tracking-[0.28em] text-[#B7AA98]"
                        >
                          Email Address *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="you@example.com"
                          value={values.email}
                          onChange={(e) => handleChange("email", e.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          className={inputBase}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-amber-300">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-[10px] uppercase tracking-[0.28em] text-[#B7AA98]"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          placeholder="+91 98200 00000"
                          value={values.phone}
                          onChange={(e) => handleChange("phone", e.target.value)}
                          aria-invalid={Boolean(errors.phone)}
                          className={inputBase}
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-amber-300">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="eventType"
                          className="block text-[10px] uppercase tracking-[0.28em] text-[#B7AA98]"
                        >
                          Event Type *
                        </label>
                        <select
                          id="eventType"
                          name="eventType"
                          required
                          value={values.eventType}
                          onChange={(e) => handleChange("eventType", e.target.value)}
                          aria-invalid={Boolean(errors.eventType)}
                          className={`${inputBase} bg-[#101010]`}
                        >
                          <option value="">Select celebration type</option>
                          {EVENT_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                        {errors.eventType && (
                          <p className="mt-1 text-xs text-amber-300">
                            {errors.eventType}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="eventDate"
                          className="block text-[10px] uppercase tracking-[0.28em] text-[#B7AA98]"
                        >
                          Event Date *
                        </label>
                        <input
                          id="eventDate"
                          name="eventDate"
                          type="date"
                          required
                          value={values.eventDate}
                          onChange={(e) => handleChange("eventDate", e.target.value)}
                          aria-invalid={Boolean(errors.eventDate)}
                          className={`${inputBase} [color-scheme:dark]`}
                        />
                        {errors.eventDate && (
                          <p className="mt-1 text-xs text-amber-300">
                            {errors.eventDate}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="eventLocation"
                          className="block text-[10px] uppercase tracking-[0.28em] text-[#B7AA98]"
                        >
                          Event Location *
                        </label>
                        <input
                          id="eventLocation"
                          name="eventLocation"
                          type="text"
                          required
                          placeholder="City, Venue or Destination"
                          value={values.eventLocation}
                          onChange={(e) =>
                            handleChange("eventLocation", e.target.value)
                          }
                          aria-invalid={Boolean(errors.eventLocation)}
                          className={inputBase}
                        />
                        {errors.eventLocation && (
                          <p className="mt-1 text-xs text-amber-300">
                            {errors.eventLocation}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="service"
                          className="block text-[10px] uppercase tracking-[0.28em] text-[#B7AA98]"
                        >
                          Preferred Service *
                        </label>
                        <select
                          id="service"
                          name="service"
                          required
                          value={values.service}
                          onChange={(e) => handleChange("service", e.target.value)}
                          aria-invalid={Boolean(errors.service)}
                          className={`${inputBase} bg-[#101010]`}
                        >
                          <option value="">Select coverage option</option>
                          {PHOTOGRAPHY_SERVICES.map((svc) => (
                            <option key={svc} value={svc}>
                              {svc}
                            </option>
                          ))}
                        </select>
                        {errors.service && (
                          <p className="mt-1 text-xs text-amber-300">
                            {errors.service}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="budget"
                          className="block text-[10px] uppercase tracking-[0.28em] text-[#B7AA98]"
                        >
                          Approximate Budget (Optional)
                        </label>
                        <select
                          id="budget"
                          name="budget"
                          value={values.budget}
                          onChange={(e) => handleChange("budget", e.target.value)}
                          className={`${inputBase} bg-[#101010]`}
                        >
                          <option value="">Select an approximate range</option>
                          {BUDGET_RANGES.map((range) => (
                            <option key={range} value={range}>
                              {range}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-[10px] uppercase tracking-[0.28em] text-[#B7AA98]"
                      >
                        Your Celebration Story *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={3}
                        placeholder="Share the atmosphere, ceremonies, and anything meaningful to you..."
                        value={values.message}
                        onChange={(e) => handleChange("message", e.target.value)}
                        aria-invalid={Boolean(errors.message)}
                        className={`${inputBase} resize-y`}
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-amber-300">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-3 bg-[#F4F0E9] px-8 py-3 text-[11px] font-medium uppercase tracking-[0.26em] text-[#101010] transition-colors hover:bg-[#C6A77B] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>VALIDATING...</span>
                          </>
                        ) : (
                          <span>SEND ENQUIRY</span>
                        )}
                      </button>

                      <p className="text-[11px] text-[#B7AA98]/75">
                        Demo booking workflow · No live email backend connected
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
