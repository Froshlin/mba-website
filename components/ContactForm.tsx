"use client";

import { useState, type FormEvent } from "react";
import { company, services } from "@/data/site";
import { Icon } from "./icons";
import Select from "./Select";

/*
  Enquiry form.

  There is no backend yet, so on submit we build an email from the
  form fields and open the visitor's email app with it ready to send.

  Later, to send enquiries straight to an inbox, replace `handleSubmit`
  with a call to a form service (e.g. Formspree, Resend) or a Next.js
  Server Action.
*/
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    const name = data.get("name");
    const organisation = data.get("company");
    const service = data.get("service");

    const subject = `Enquiry: ${service}${organisation ? ` (${organisation})` : ""}`;
    const body = [
      `Name: ${name}`,
      `Company: ${organisation || "-"}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone") || "-"}`,
      `Service: ${service}`,
      "",
      `${data.get("message")}`,
    ].join("\n");

    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  // Shared styles for inputs, so every field looks the same
  const fieldClass =
    "mt-2 block w-full rounded-sm border border-navy-100 bg-white px-4 py-3 text-navy-900 placeholder:text-navy-900/35 transition-colors focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/10";
  const labelClass = "text-sm font-medium text-navy-900";

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className={labelClass}>
        Full name <span className="text-brand-red">*</span>
        <input name="name" required autoComplete="name" className={fieldClass} placeholder="Your name" />
      </label>

      <label className={labelClass}>
        Company
        <input name="company" autoComplete="organization" className={fieldClass} placeholder="Company name" />
      </label>

      <label className={labelClass}>
        Email <span className="text-brand-red">*</span>
        <input name="email" type="email" required autoComplete="email" className={fieldClass} placeholder="you@company.com" />
      </label>

      <label className={labelClass}>
        Phone
        <input name="phone" type="tel" autoComplete="tel" className={fieldClass} placeholder="080..." />
      </label>

      <div className="sm:col-span-2">
        <Select
          name="service"
          label="What do you need help with?"
          options={[
            ...services.map((service) => service.title),
            "Vendor registration / onboarding",
            "Partnership enquiry",
            "Something else",
          ]}
        />
      </div>

      <label className={`${labelClass} sm:col-span-2`}>
        Your requirement <span className="text-brand-red">*</span>
        <textarea
          name="message"
          required
          rows={5}
          className={`${fieldClass} resize-y`}
          placeholder="Tell us what you need, quantities, location and timelines."
        />
      </label>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="btn btn-primary">
          Send Enquiry
          <Icon name="arrowRight" className="size-4" />
        </button>
        <p className="text-sm text-navy-900/55" aria-live="polite">
          {sent
            ? "Your email app should now be open. Just hit send."
            : "Fields marked * are required."}
        </p>
      </div>
    </form>
  );
}
