"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/config/site";
import { validateLeadForm, type LeadFormData } from "@/lib/validation";
import { trackPixelEvent, getFacebookCookies } from "@/lib/metaPixel";

type FormErrors = Partial<Record<keyof LeadFormData, string>>;

const initialFormData: LeadFormData = {
  name: "",
  phone: "",
  city: "",
  projectType: "",
  budgetRange: "",
};

export default function LeadForm() {
  const { form } = siteConfig;
  const [formData, setFormData] = useState<LeadFormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  function updateField<K extends keyof LeadFormData>(key: K, value: LeadFormData[K]) {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const validationErrors = validateLeadForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("submitting");

    const eventId =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `lead-${Date.now()}-${Math.random().toString(36).slice(2)}`;

    const { fbp, fbc } = getFacebookCookies();
    const payload = {
      ...formData,
      eventId,
      fbp,
      fbc,
      pageUrl: typeof window !== "undefined" ? window.location.href : undefined,
    };

    if (process.env.NODE_ENV !== "production") {
      console.log("[LeadForm] Submitting lead:", payload);
    }

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      // Fire the client-side Pixel "Lead" event only after a confirmed
      // successful submission — same eventId as the server-side Conversions
      // API call, so Meta de-duplicates the two.
      trackPixelEvent(
        "Lead",
        { content_name: formData.projectType, city: formData.city },
        eventId
      );

      setStatus("success");
    } catch (error) {
      console.error("[LeadForm] Submission failed:", error);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <section id="lead-form" className="scroll-mt-4 px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-md rounded-2xl border-2 border-brand-100 bg-white p-8 text-center shadow-sm">
          <h2 className="text-2xl font-bold text-brand-900">{form.successHeading}</h2>
          <p className="mt-3 text-base text-slate-600">{form.successMessage}</p>
        </div>
      </section>
    );
  }

  return (
    <section id="lead-form" className="scroll-mt-4 bg-brand-100/60 px-5 py-14 sm:py-20">
      <div className="mx-auto max-w-md">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-brand-900 sm:text-3xl">{form.heading}</h2>
          <p className="mt-3 text-base text-slate-600">{form.subheading}</p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-8 space-y-4 rounded-2xl bg-white p-6 shadow-sm sm:p-8"
        >
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-700">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              value={formData.name}
              onChange={(e) => updateField("name", e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-base text-slate-900 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20 focus:outline-none"
              placeholder="Your name"
            />
            {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="phone" className="mb-1 block text-sm font-medium text-slate-700">
              Phone Number
            </label>
            <input
              id="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              value={formData.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-base text-slate-900 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20 focus:outline-none"
              placeholder="10-digit mobile number"
            />
            {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
          </div>

          <div>
            <label htmlFor="city" className="mb-1 block text-sm font-medium text-slate-700">
              City / Project Location
            </label>
            <input
              id="city"
              type="text"
              autoComplete="address-level2"
              value={formData.city}
              onChange={(e) => updateField("city", e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-base text-slate-900 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20 focus:outline-none"
              placeholder="e.g. Hyderabad"
            />
            {errors.city && <p className="mt-1 text-xs text-red-600">{errors.city}</p>}
          </div>

          <div>
            <label htmlFor="projectType" className="mb-1 block text-sm font-medium text-slate-700">
              Project Type
            </label>
            <select
              id="projectType"
              value={formData.projectType}
              onChange={(e) => updateField("projectType", e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20 focus:outline-none"
            >
              <option value="">Select project type</option>
              {form.projectTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {errors.projectType && (
              <p className="mt-1 text-xs text-red-600">{errors.projectType}</p>
            )}
          </div>

          <div>
            <label htmlFor="budgetRange" className="mb-1 block text-sm font-medium text-slate-700">
              Budget Range <span className="text-slate-400">(optional)</span>
            </label>
            <select
              id="budgetRange"
              value={formData.budgetRange}
              onChange={(e) => updateField("budgetRange", e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20 focus:outline-none"
            >
              <option value="">Select budget range</option>
              {form.budgetRanges.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
          </div>

          {status === "error" && (
            <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
              Something went wrong. Please try again or call us directly.
            </p>
          )}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full rounded-lg bg-accent-500 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-accent-600/20 transition-colors duration-150 hover:bg-accent-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "submitting" ? form.submittingLabel : form.submitLabel}
          </button>
        </form>
      </div>
    </section>
  );
}
