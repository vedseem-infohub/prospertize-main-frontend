"use client";

import { useState, type FormEvent } from "react";

interface FormValues {
  name: string;
  email: string;
  phone: string;
  brandName: string;
  city: string;
  stage: string;
  outletsCount: string;
  supportArea: string;
  challenge: string;
}

const EMAILJS_ENDPOINT = "https://api.emailjs.com/api/v1.0/email/send";
const EMAILJS_SERVICE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim() ?? "";
const EMAILJS_TEMPLATE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim() ?? "";
const EMAILJS_AUTOREPLY_TEMPLATE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID?.trim() ?? "";
const EMAILJS_PUBLIC_KEY =
  process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim() ?? "";
const CONTACT_TO_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_TO_EMAIL?.trim() || "care@prospertize.com";

async function sendEmailJsTemplate(
  templateId: string,
  templateParams: Record<string, string>
): Promise<Response> {
  return fetch(EMAILJS_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      service_id: EMAILJS_SERVICE_ID,
      template_id: templateId,
      user_id: EMAILJS_PUBLIC_KEY,
      template_params: templateParams,
    }),
  });
}

const SUCCESS_MESSAGE =
  "Thank you. Your enquiry has been received. The ProsPertize team will review it and respond using the contact details you provided.";

const ERROR_MESSAGE_PREFIX =
  "We could not submit your enquiry. Please try again or email ";

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  phone: "",
  brandName: "",
  city: "",
  stage: "",
  outletsCount: "",
  supportArea: "",
  challenge: "",
};

const STAGE_OPTIONS = [
  "Concept / pre-opening",
  "Single operating outlet",
  "Multi-unit operator",
  "Franchisor / preparing to franchise",
  "Independent franchisee",
  "Other",
];

const SUPPORT_OPTIONS = [
  "Restaurant operating advisory",
  "Franchisor operating systems",
  "Independent franchisee support",
  "Not sure yet",
];

const inputClassName =
  "block w-full border border-transparent focus:border-[#d69f38] outline-none bg-white/95 rounded-[12px] px-[12px] py-[10px] text-[15px] md:text-[16px] text-[#3d3d3d] placeholder:text-black/75 transition-colors";

const labelClassName =
  "block text-[#d69f38] font-bold text-[15px] md:text-[16px] mb-[5px]";

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormValues, string>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "init" | "submitting" | "sent" | "invalid" | "failed"
  >("init");
  const [responseMessage, setResponseMessage] = useState<string>("");

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitStatus !== "init" && submitStatus !== "submitting") {
      setSubmitStatus("init");
      setResponseMessage("");
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const nextErrors: Partial<Record<keyof FormValues, string>> = {};

    if (!values.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!values.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!values.challenge.trim()) {
      nextErrors.challenge =
        "Please tell us about your current operating challenge.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitStatus("invalid");
      setResponseMessage(
        "One or more required fields have an error. Please check and try again."
      );
      return;
    }

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      console.error(
        "EmailJS is not configured. Set NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, and NEXT_PUBLIC_EMAILJS_PUBLIC_KEY in .env.local."
      );
      setSubmitStatus("failed");
      setResponseMessage("");
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    setSubmitStatus("submitting");
    setResponseMessage("");

    try {
      const name = values.name.trim();
      const email = values.email.trim();
      const phone = values.phone.trim() || "Not provided";
      const brandName = values.brandName.trim() || "Not provided";
      const city = values.city.trim() || "Not provided";
      const stage = values.stage || "Not specified";
      const outletsCount = values.outletsCount.trim() || "Not provided";
      const supportArea = values.supportArea || "Not specified";
      const challenge = values.challenge.trim();

      const formattedMessage = [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone / WhatsApp: ${phone}`,
        `Restaurant / Brand / Concept Name: ${brandName}`,
        `City / Market: ${city}`,
        `Stage of Business: ${stage}`,
        `Number of Outlets / Units: ${outletsCount}`,
        `What support are you looking for?: ${supportArea}`,
        `Current Challenge:\n${challenge}`,
      ].join("\n");

      const sharedParams = {
        name,
        email,
        phone,
        brand_name: brandName,
        city,
        stage,
        outlets_count: outletsCount,
        support_area: supportArea,
        challenge,
        message: formattedMessage,
      };

      const teamResponse = await sendEmailJsTemplate(EMAILJS_TEMPLATE_ID, {
        ...sharedParams,
        to_email: CONTACT_TO_EMAIL,
        from_name: name,
        from_email: email,
        reply_to: email,
      });

      if (!teamResponse.ok) {
        console.error(
          "EmailJS team delivery failed:",
          teamResponse.status,
          await teamResponse.text()
        );
        setSubmitStatus("failed");
        setResponseMessage("");
        return;
      }

      if (EMAILJS_AUTOREPLY_TEMPLATE_ID) {
        const userResponse = await sendEmailJsTemplate(
          EMAILJS_AUTOREPLY_TEMPLATE_ID,
          {
            ...sharedParams,
            to_email: email,
            to_name: name,
            from_name: "ProsPertize",
            from_email: CONTACT_TO_EMAIL,
            reply_to: CONTACT_TO_EMAIL,
          }
        );

        if (!userResponse.ok) {
          console.error(
            "EmailJS submitter confirmation failed:",
            userResponse.status,
            await userResponse.text()
          );
          setSubmitStatus("failed");
          setResponseMessage("");
          return;
        }
      } else {
        console.warn(
          "NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID is not set; skipped confirmation email to submitter."
        );
      }

      setSubmitStatus("sent");
      setResponseMessage(SUCCESS_MESSAGE);
      setValues(INITIAL_VALUES);
    } catch {
      setSubmitStatus("failed");
      setResponseMessage("");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="wpcf7"
      id="wpcf7-f124-p41-o1"
      lang="en-US"
      dir="ltr"
      data-wpcf7-id="124"
    >
      {/* Screen reader status region */}
      <div className="screen-reader-response sr-only">
        <p role="status" aria-live="polite" aria-atomic="true">
          {submitStatus === "sent"
            ? SUCCESS_MESSAGE
            : submitStatus === "failed"
              ? `${ERROR_MESSAGE_PREFIX}${CONTACT_TO_EMAIL}.`
              : responseMessage}
        </p>
        {Object.keys(errors).length > 0 && (
          <ul>
            {Object.entries(errors).map(([field, msg]) => (
              <li key={field}>{msg}</li>
            ))}
          </ul>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="wpcf7-form"
        aria-label="Contact form"
        noValidate
        data-status={submitStatus}
      >
        {/* 1. Name* */}
        <div className="mb-[12px]">
          <label htmlFor="contact-name" className={labelClassName}>
            Name*
          </label>
          <input
            id="contact-name"
            name="your-name"
            type="text"
            maxLength={400}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder="Enter Your Name..."
            value={values.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className={inputClassName}
          />
          {errors.name && (
            <p
              id="contact-name-error"
              role="alert"
              className="mt-1 text-[13px] text-red-700 font-medium"
            >
              {errors.name}
            </p>
          )}
        </div>

        {/* 2. Email* */}
        <div className="mb-[12px]">
          <label htmlFor="contact-email" className={labelClassName}>
            Email*
          </label>
          <input
            id="contact-email"
            name="your-email"
            type="email"
            maxLength={400}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            placeholder="Enter Your Email..."
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            className={inputClassName}
          />
          {errors.email && (
            <p
              id="contact-email-error"
              role="alert"
              className="mt-1 text-[13px] text-red-700 font-medium"
            >
              {errors.email}
            </p>
          )}
        </div>

        {/* 3. Phone / WhatsApp */}
        <div className="mb-[12px]">
          <label htmlFor="contact-phone" className={labelClassName}>
            Phone / WhatsApp
          </label>
          <input
            id="contact-phone"
            name="tel-270"
            type="tel"
            maxLength={400}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
            placeholder="Enter Phone Number..."
            value={values.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            className={inputClassName}
          />
          {errors.phone && (
            <p
              id="contact-phone-error"
              role="alert"
              className="mt-1 text-[13px] text-red-700 font-medium"
            >
              {errors.phone}
            </p>
          )}
        </div>

        {/* 4. Restaurant / Brand / Concept Name */}
        <div className="mb-[12px]">
          <label htmlFor="contact-brand" className={labelClassName}>
            Restaurant / Brand / Concept Name
          </label>
          <input
            id="contact-brand"
            name="text-368"
            type="text"
            maxLength={400}
            aria-invalid={Boolean(errors.brandName)}
            aria-describedby={
              errors.brandName ? "contact-brand-error" : undefined
            }
            placeholder="Enter name..."
            value={values.brandName}
            onChange={(e) => handleChange("brandName", e.target.value)}
            className={inputClassName}
          />
          {errors.brandName && (
            <p
              id="contact-brand-error"
              role="alert"
              className="mt-1 text-[13px] text-red-700 font-medium"
            >
              {errors.brandName}
            </p>
          )}
        </div>

        {/* 5. City / Market */}
        <div className="mb-[12px]">
          <label htmlFor="contact-city" className={labelClassName}>
            City / Market
          </label>
          <input
            id="contact-city"
            name="text-579"
            type="text"
            maxLength={400}
            aria-invalid={Boolean(errors.city)}
            aria-describedby={errors.city ? "contact-city-error" : undefined}
            placeholder="Enter Your City..."
            value={values.city}
            onChange={(e) => handleChange("city", e.target.value)}
            className={inputClassName}
          />
          {errors.city && (
            <p
              id="contact-city-error"
              role="alert"
              className="mt-1 text-[13px] text-red-700 font-medium"
            >
              {errors.city}
            </p>
          )}
        </div>

        {/* 6. Stage of Business */}
        <div className="mb-[12px]">
          <label htmlFor="contact-stage" className={labelClassName}>
            Stage of Business
          </label>
          <select
            id="contact-stage"
            name="select-796"
            aria-invalid={Boolean(errors.stage)}
            aria-describedby={errors.stage ? "contact-stage-error" : undefined}
            value={values.stage}
            onChange={(e) => handleChange("stage", e.target.value)}
            className={inputClassName}
          >
            <option value="">Select stage of business.</option>
            {STAGE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.stage && (
            <p
              id="contact-stage-error"
              role="alert"
              className="mt-1 text-[13px] text-red-700 font-medium"
            >
              {errors.stage}
            </p>
          )}
        </div>

        {/* 7. Number of Outlets / Units */}
        <div className="mb-[12px]">
          <label htmlFor="contact-outlets" className={labelClassName}>
            Number of Outlets / Units
          </label>
          <input
            id="contact-outlets"
            name="text-841"
            type="text"
            maxLength={400}
            aria-invalid={Boolean(errors.outletsCount)}
            aria-describedby={
              errors.outletsCount ? "contact-outlets-error" : undefined
            }
            placeholder="Enter number of outlets / units..."
            value={values.outletsCount}
            onChange={(e) => handleChange("outletsCount", e.target.value)}
            className={inputClassName}
          />
          {errors.outletsCount && (
            <p
              id="contact-outlets-error"
              role="alert"
              className="mt-1 text-[13px] text-red-700 font-medium"
            >
              {errors.outletsCount}
            </p>
          )}
        </div>

        {/* 8. What support are you looking for? */}
        <div className="mb-[12px]">
          <label htmlFor="contact-support" className={labelClassName}>
            What support are you looking for?
          </label>
          <select
            id="contact-support"
            name="select-1"
            aria-invalid={Boolean(errors.supportArea)}
            aria-describedby={
              errors.supportArea ? "contact-support-error" : undefined
            }
            value={values.supportArea}
            onChange={(e) => handleChange("supportArea", e.target.value)}
            className={inputClassName}
          >
            <option value="">Select support area.</option>
            {SUPPORT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.supportArea && (
            <p
              id="contact-support-error"
              role="alert"
              className="mt-1 text-[13px] text-red-700 font-medium"
            >
              {errors.supportArea}
            </p>
          )}
        </div>

        {/* 9. Current Challenge* */}
        <div className="mb-[12px]">
          <label htmlFor="contact-challenge" className={labelClassName}>
            Current Challenge*
          </label>
          <textarea
            id="contact-challenge"
            name="your-message"
            rows={6}
            maxLength={2000}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.challenge)}
            aria-describedby={
              errors.challenge ? "contact-challenge-error" : undefined
            }
            placeholder="Tell us about your current operating challenge in detail."
            value={values.challenge}
            onChange={(e) => handleChange("challenge", e.target.value)}
            className={`${inputClassName} min-h-[150px] resize-y`}
          />
          {errors.challenge && (
            <p
              id="contact-challenge-error"
              role="alert"
              className="mt-1 text-[13px] text-red-700 font-medium"
            >
              {errors.challenge}
            </p>
          )}
        </div>

        {/* Single submit button + spinner */}
        <div className="mt-[16px] flex items-center gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="inline-flex items-center bg-[#d69f38] hover:bg-black disabled:opacity-70 disabled:cursor-not-allowed text-white text-[14px] md:text-[15px] font-semibold rounded-[9px] p-[5px] pl-[15px] shadow-[2px_2px_7px_rgba(0,0,0,0.17)] transition-colors duration-300 cursor-pointer"
          >
            <span>{isSubmitting ? "Sending..." : "Send enquiry"}</span>
            <span
              className="w-[35px] h-[35px] bg-white rounded-[7px] ml-[14px] inline-flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              {isSubmitting ? (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-4 h-4 animate-spin text-[#d69f38]"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="3"
                    className="opacity-25"
                  />
                  <path
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    className="opacity-85"
                  />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="#d69f38"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <path d="M4 10h12M11 5l5 5-5 5" />
                </svg>
              )}
            </span>
          </button>

          <span
            className={`wpcf7-spinner inline-block w-5 h-5 rounded-full border-2 border-[#d69f38] border-t-transparent animate-spin ${
              isSubmitting ? "visible" : "hidden"
            }`}
            aria-hidden="true"
          />
        </div>

        {/* Status / error output region */}
        <div
          className={`wpcf7-response-output ${
            submitStatus === "sent"
              ? "mt-4 rounded-[10px] border border-[#d69f38] bg-white px-4 py-3 text-[14px] md:text-[15px] text-[#1c1c1c]"
              : submitStatus === "invalid" || submitStatus === "failed"
                ? "mt-4 rounded-[10px] border border-red-600 bg-white px-4 py-3 text-[14px] md:text-[15px] text-red-700"
                : "hidden"
          }`}
          role={submitStatus === "sent" ? "status" : "alert"}
          aria-live="polite"
          aria-hidden={submitStatus === "init" || submitStatus === "submitting"}
        >
          {submitStatus === "sent" && SUCCESS_MESSAGE}
          {submitStatus === "invalid" && responseMessage}
          {submitStatus === "failed" && (
            <>
              {ERROR_MESSAGE_PREFIX}
              <a
                href={`mailto:${CONTACT_TO_EMAIL}`}
                className="underline font-semibold hover:text-black transition-colors"
              >
                {CONTACT_TO_EMAIL}
              </a>
              .
            </>
          )}
        </div>
      </form>
    </div>
  );
}
