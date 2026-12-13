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

interface Cf7InvalidField {
  field?: string;
  message?: string;
}

interface Cf7Response {
  status?: string;
  message?: string;
  invalid_fields?: Cf7InvalidField[];
}

const CF7_FORM_ID = "124";
const CF7_UNIT_TAG = "wpcf7-f124-p41-o1";
const CF7_CONTAINER_POST = "41";
const CF7_ENDPOINT =
  process.env.NEXT_PUBLIC_CF7_ENDPOINT ??
  `https://prospertize.com/wp-json/contact-form-7/v1/contact-forms/${CF7_FORM_ID}/feedback`;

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

const CF7_FIELD_MAP: Record<string, keyof FormValues> = {
  "your-name": "name",
  "your-email": "email",
  "tel-270": "phone",
  "text-368": "brandName",
  "text-579": "city",
  "select-796": "stage",
  "text-841": "outletsCount",
  "select-1": "supportArea",
  "your-message": "challenge",
};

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

    setErrors({});
    setIsSubmitting(true);
    setSubmitStatus("submitting");
    setResponseMessage("");

    try {
      const formData = new FormData();
      formData.append("_wpcf7", CF7_FORM_ID);
      formData.append("_wpcf7_version", "6.1.4");
      formData.append("_wpcf7_locale", "en_US");
      formData.append("_wpcf7_unit_tag", CF7_UNIT_TAG);
      formData.append("_wpcf7_container_post", CF7_CONTAINER_POST);
      formData.append("your-name", values.name.trim());
      formData.append("your-email", values.email.trim());
      formData.append("tel-270", values.phone.trim());
      formData.append("text-368", values.brandName.trim());
      formData.append("text-579", values.city.trim());
      formData.append("select-796", values.stage);
      formData.append("text-841", values.outletsCount.trim());
      formData.append("select-1", values.supportArea);
      formData.append("your-message", values.challenge.trim());

      const response = await fetch(CF7_ENDPOINT, {
        method: "POST",
        body: formData,
      });

      const data = (await response.json().catch(() => ({}))) as Cf7Response;

      if (response.ok && data.status === "mail_sent") {
        setSubmitStatus("sent");
        setResponseMessage(SUCCESS_MESSAGE);
        setValues(INITIAL_VALUES);
      } else if (
        data.status === "validation_failed" &&
        Array.isArray(data.invalid_fields)
      ) {
        const serverErrors: Partial<Record<keyof FormValues, string>> = {};
        for (const item of data.invalid_fields) {
          if (item.field && item.message) {
            const mapped = CF7_FIELD_MAP[item.field];
            if (mapped) {
              serverErrors[mapped] = item.message;
            }
          }
        }
        setErrors(serverErrors);
        setSubmitStatus("invalid");
        setResponseMessage(
          data.message ||
            "One or more fields have an error. Please check and try again."
        );
      } else {
        setSubmitStatus("failed");
        setResponseMessage("");
      }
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
      id={CF7_UNIT_TAG}
      lang="en-US"
      dir="ltr"
      data-wpcf7-id={CF7_FORM_ID}
    >
      {/* Screen reader status region matching Contact Form 7 */}
      <div className="screen-reader-response sr-only">
        <p role="status" aria-live="polite" aria-atomic="true">
          {submitStatus === "sent"
            ? SUCCESS_MESSAGE
            : submitStatus === "failed"
              ? `${ERROR_MESSAGE_PREFIX}care@prospertize.com.`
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
            placeholder="Enter Phone Number..."
            value={values.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            className={inputClassName}
          />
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
            placeholder="Enter name..."
            value={values.brandName}
            onChange={(e) => handleChange("brandName", e.target.value)}
            className={inputClassName}
          />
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
            placeholder="Enter Your City..."
            value={values.city}
            onChange={(e) => handleChange("city", e.target.value)}
            className={inputClassName}
          />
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
            placeholder="Enter number of outlets / units..."
            value={values.outletsCount}
            onChange={(e) => handleChange("outletsCount", e.target.value)}
            className={inputClassName}
          />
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

        {/* Single submit button + CF7 spinner */}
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

        {/* Contact Form 7 response / error output region */}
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
                href="mailto:care@prospertize.com"
                className="underline font-semibold hover:text-black transition-colors"
              >
                care@prospertize.com
              </a>
              .
            </>
          )}
        </div>
      </form>
    </div>
  );
}
