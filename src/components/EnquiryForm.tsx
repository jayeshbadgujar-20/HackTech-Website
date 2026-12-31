"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { buildWhatsAppUrl, siteConfig } from "@/data/config";
import { services } from "@/data/services";

interface EnquiryFormProps {
  /** Preselect a service by its slug (e.g. "it", "gomap", "gocars") */
  defaultService?: string;
  /** Optional subject context (e.g. "Schedule a Visit — Limestone Courtyard Villa") */
  subjectContext?: string;
  /** Optional prefilled message */
  defaultMessage?: string;
  /** Submit button label */
  submitLabel?: string;
  /** Show extra date/time input for visits or test drives */
  showScheduleField?: boolean;
  scheduleLabel?: string;
  /** Compact single-column layout for sidebars */
  compact?: boolean;
}

export function EnquiryForm({
  defaultService = "",
  subjectContext,
  defaultMessage = "",
  submitLabel = "Send Enquiry",
  showScheduleField = false,
  scheduleLabel = "Preferred Date & Time",
  compact = false,
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(defaultService);
  const [preferredTime, setPreferredTime] = useState("");
  const [message, setMessage] = useState(defaultMessage);
  // Honeypot spam protection field
  const [botField, setBotField] = useState("");

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error" | "setup-needed"
  >("idle");
  const [errorText, setErrorText] = useState("");

  const validate = (): string | null => {
    if (name.trim().length < 2) return "Please enter your full name.";
    if (
      email.trim() !== "" &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      return "Please enter a valid email address.";
    }
    if (phone.trim().length < 7) {
      return "Please enter a valid phone or WhatsApp number.";
    }
    if (message.trim().length < 10) {
      return "Please include a brief message (at least 10 characters).";
    }
    return null;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    // Spam honeypot triggered — silently pretend success
    if (botField.trim() !== "") {
      setStatus("success");
      return;
    }

    const validationError = validate();
    if (validationError) {
      setStatus("error");
      setErrorText(validationError);
      return;
    }

    setStatus("submitting");
    setErrorText("");

    const selectedServiceObj = services.find((s) => s.slug === service);
    const serviceLabel = selectedServiceObj?.name || service || "General Enquiry";
    const subject = subjectContext
      ? `${siteConfig.forms.subjectPrefix}: ${subjectContext}`
      : `${siteConfig.forms.subjectPrefix} — ${serviceLabel}`;

    const isWeb3Placeholder =
      siteConfig.forms.provider === "web3forms" &&
      siteConfig.forms.web3formsAccessKey.includes("YOUR_WEB3FORMS");
    const isFormspreePlaceholder =
      siteConfig.forms.provider === "formspree" &&
      siteConfig.forms.formspreeFormId.includes("YOUR_FORMSPREE");

    if (isWeb3Placeholder || isFormspreePlaceholder) {
      // Friendly guidance until the site owner plugs in their free form key
      setStatus("setup-needed");
      return;
    }

    try {
      let response: Response;
      if (siteConfig.forms.provider === "web3forms") {
        response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: siteConfig.forms.web3formsAccessKey,
            subject,
            from_name: siteConfig.name,
            name: name.trim(),
            email: email.trim() || "Not provided",
            phone: phone.trim(),
            service: serviceLabel,
            ...(showScheduleField && preferredTime
              ? { preferred_schedule: preferredTime.trim() }
              : {}),
            message: message.trim(),
            botcheck: "",
          }),
        });
      } else {
        response = await fetch(
          `https://formspree.io/f/${siteConfig.forms.formspreeFormId}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              _subject: subject,
              name: name.trim(),
              email: email.trim() || "Not provided",
              phone: phone.trim(),
              service: serviceLabel,
              ...(showScheduleField && preferredTime
                ? { preferred_schedule: preferredTime.trim() }
                : {}),
              message: message.trim(),
            }),
          }
        );
      }

      if (!response.ok) {
        throw new Error("Unable to send your enquiry right now.");
      }

      setStatus("success");
      setName("");
      setEmail("");
      setPhone("");
      setPreferredTime("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorText(
        "We could not submit your enquiry right now. Please try again or reach us directly on WhatsApp."
      );
    }
  };

  const whatsappSummary = `Hello HackTech, my name is ${name || "[Your Name]"}. I'm enquiring about ${subjectContext ||
    services.find((s) => s.slug === service)?.name ||
    "your services"
    }. ${message || ""}`;

  if (status === "success") {
    return (
      <div className="rounded-lg border border-gomap/40 bg-gomap/5 p-6 sm:p-8 text-center space-y-4">
        <CheckCircle2 className="w-10 h-10 text-gomap mx-auto" strokeWidth={1.5} />
        <h3 className="font-serif text-3xl text-fg">Enquiry Received</h3>
        <p className="text-sm text-fg-muted max-w-md mx-auto leading-relaxed">
          Thank you for writing to {siteConfig.name}. Our team will review your
          details and respond promptly.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-md border border-border text-xs uppercase tracking-[0.14em] text-fg hover:border-accent hover:text-accent transition-colors cursor-pointer"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot spam protection (hidden from human users) */}
      <input
        type="text"
        name="company_website_url"
        tabIndex={-1}
        autoComplete="off"
        value={botField}
        onChange={(e) => setBotField(e.target.value)}
        className="sr-only"
        aria-hidden="true"
      />

      <div className={`grid grid-cols-1 ${compact ? "" : "sm:grid-cols-2"} gap-5`}>
        <div>
          <label
            htmlFor={`name-${defaultService || "general"}`}
            className="block text-[11px] uppercase tracking-[0.16em] text-fg-muted mb-2 font-medium"
          >
            Full Name *
          </label>
          <input
            id={`name-${defaultService || "general"}`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="ht-input"
          />
        </div>

        <div>
          <label
            htmlFor={`phone-${defaultService || "general"}`}
            className="block text-[11px] uppercase tracking-[0.16em] text-fg-muted mb-2 font-medium"
          >
            Phone / WhatsApp *
          </label>
          <input
            id={`phone-${defaultService || "general"}`}
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 86985 61444"
            className="ht-input"
          />
        </div>
      </div>

      <div className={`grid grid-cols-1 ${compact ? "" : "sm:grid-cols-2"} gap-5`}>
        <div>
          <label
            htmlFor={`email-${defaultService || "general"}`}
            className="block text-[11px] uppercase tracking-[0.16em] text-fg-muted mb-2 font-medium"
          >
            Email Address (Optional)
          </label>
          <input
            id={`email-${defaultService || "general"}`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@domain.com"
            className="ht-input"
          />
        </div>

        <div>
          <label
            htmlFor={`service-${defaultService || "general"}`}
            className="block text-[11px] uppercase tracking-[0.16em] text-fg-muted mb-2 font-medium"
          >
            Service of Interest
          </label>
          <select
            id={`service-${defaultService || "general"}`}
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="ht-input cursor-pointer"
          >
            <option value="">General Enquiry</option>
            {services.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {showScheduleField && (
        <div>
          <label
            htmlFor={`schedule-${defaultService || "visit"}`}
            className="block text-[11px] uppercase tracking-[0.16em] text-fg-muted mb-2 font-medium"
          >
            {scheduleLabel}
          </label>
          <input
            id={`schedule-${defaultService || "visit"}`}
            type="text"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            placeholder="e.g. Saturday at 11:00 AM"
            className="ht-input"
          />
        </div>
      )}

      <div>
        <label
          htmlFor={`message-${defaultService || "general"}`}
          className="block text-[11px] uppercase tracking-[0.16em] text-fg-muted mb-2 font-medium"
        >
          Message *
        </label>
        <textarea
          id={`message-${defaultService || "general"}`}
          rows={compact ? 3 : 4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us briefly about your requirements..."
          className="ht-input resize-y"
        />
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-md border border-red-500/40 bg-red-500/10 p-3.5 text-sm text-red-700 dark:text-red-300"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorText}</span>
        </div>
      )}

      {status === "setup-needed" && (
        <div
          role="status"
          className="rounded-md border border-accent/50 bg-accent/10 p-4 text-sm text-fg space-y-2.5"
        >
          <p className="font-medium">
            Form validated — email key not connected yet.
          </p>
          <p className="text-xs text-fg-muted leading-relaxed">
            To receive submissions in your email inbox, add your free Web3Forms
            access key (or Formspree form ID) inside{" "}
            <code className="font-mono text-accent">src/data/config.ts</code>.
            In the meantime, you can send this enquiry directly via WhatsApp:
          </p>
          <a
            href={buildWhatsAppUrl(whatsappSummary)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[40px] px-4 rounded-md bg-[#15803D] text-white text-xs uppercase tracking-[0.12em] font-medium hover:bg-[#166534] transition-colors"
          >
            <FaWhatsapp className="w-4 h-4" />
            Send via WhatsApp
          </a>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 rounded-md bg-accent text-on-accent text-xs uppercase tracking-[0.14em] font-semibold hover:bg-accent-hover transition-colors disabled:opacity-60 cursor-pointer"
        >
          <Send className="w-4 h-4" strokeWidth={1.7} />
          {status === "submitting" ? "Sending..." : submitLabel}
        </button>

      </div>
    </form>
  );
}
