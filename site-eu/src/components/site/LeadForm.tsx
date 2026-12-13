"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { site } from "@/content";
import { isEmailValid, isPhoneValid } from "@/lib/format";
import { ERROR_TEXT, postJson } from "@/lib/api";
import PhoneInput from "@/components/forms/PhoneInput";
import Consent from "@/components/forms/Consent";
import Honeypot from "@/components/forms/Honeypot";
import Reveal from "./Reveal";
import { MessengerButtons } from "./Messengers";
import { hasDirectContacts } from "@/lib/contacts";

/**
 * Project inquiry. Browser checks are for convenience;
 * real validation, anti-spam and the notification happen on the server (/api/lead).
 */
const SERVER_ERRORS: Record<string, string> = {
  name: "Please enter your name (at least 2 letters)",
  email: "Please enter a valid work email",
  phone: "Please check the phone number, e.g. +49 151 2345 6789",
  consent: "Please agree to the processing of your data",
};
export default function LeadForm() {
  const { contact } = site;
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [niche, setNiche] = useState("");
  const [comment, setComment] = useState("");
  const [consent, setConsent] = useState(false);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState("");

  async function submit(e: FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = SERVER_ERRORS.name;
    if (!isEmailValid(email)) next.email = SERVER_ERRORS.email;
    if (!isPhoneValid(phone)) next.phone = SERVER_ERRORS.phone;
    if (!consent) next.consent = SERVER_ERRORS.consent;
    setErrors(next);
    setFormError("");
    if (Object.keys(next).length) {
      document.getElementById(`lead-${Object.keys(next)[0]}`)?.focus();
      return;
    }
    setSending(true);
    const { status, data } = await postJson("/api/lead", { name, email, phone, niche, comment, consent, company: trap });
    setSending(false);
    if (status === 200 || status === 201) return router.push("/thanks");
    if (data.error === "validation" && data.fields && typeof data.fields === "object") {
      const fields = data.fields as Record<string, string>;
      setErrors(Object.fromEntries(Object.keys(fields).filter((k) => SERVER_ERRORS[k]).map((k) => [k, SERVER_ERRORS[k]])));
    }
    setFormError(ERROR_TEXT[String(data.error)] ?? ERROR_TEXT.server_error);
  }

  return (
    <section data-hide-sticky-cta id="contact" aria-labelledby="lead-title" className="section bg-surface">
      <div className="container-x grid gap-10 md:grid-cols-2 md:gap-16">
        <Reveal>
          <p className="eyebrow mb-4">Contact</p>
          <h2 id="lead-title" className="h-section">{contact.title}</h2>
          <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-muted">{contact.text}</p>
          <p className="mt-8 inline-flex items-center gap-3 rounded-full bg-accent-soft px-5 py-3 text-sm font-semibold text-accent">
            <span className="relative flex size-2.5" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
            </span>
            {contact.responsePromise}
          </p>
          <MessengerButtons className="mt-8" />
          {hasDirectContacts && <p className="mt-4 text-sm text-muted">Prefer not to use a form? Email or message us directly — we’ll reply there.</p>}
        </Reveal>

        <form onSubmit={submit} noValidate className="relative flex flex-col gap-5 rounded-3xl border border-line bg-bg p-6 md:p-8">
          <Honeypot value={trap} onChange={setTrap} />
          <fieldset>
            <legend className="label">Your niche</legend>
            <div className="flex flex-wrap gap-2">
              {contact.niches.map((n) => (
                <label key={n} className="cursor-pointer">
                  <input type="radio" name="niche" value={n} checked={niche === n} onChange={() => setNiche(n)} className="peer sr-only" />
                  <span className="inline-block rounded-full border border-line px-4 py-2 text-sm transition-colors peer-checked:border-accent peer-checked:bg-accent peer-checked:text-accent-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent hover:bg-surface-2 peer-checked:hover:bg-accent">
                    {n}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="lead-name" className="label">
              Your name <span aria-hidden="true" className="text-accent">*</span>
            </label>
            <input
              id="lead-name"
              name="name"
              autoComplete="name"
              required
              maxLength={50}
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={!!errors.name || undefined}
              aria-describedby={errors.name ? "lead-name-err" : undefined}
              className="field"
            />
            {errors.name && <p id="lead-name-err" className="mt-1.5 text-sm text-[var(--danger)]">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="lead-email" className="label">
              Work email <span aria-hidden="true" className="text-accent">*</span>
            </label>
            <input
              id="lead-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              aria-required="true"
              maxLength={254}
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={!!errors.email || undefined}
              aria-describedby={errors.email ? "lead-email-err" : undefined}
              className="field"
            />
            {errors.email && <p id="lead-email-err" className="mt-1.5 text-sm text-[var(--danger)]">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="lead-phone" className="label">Phone or WhatsApp <span className="font-normal text-muted">(optional)</span></label>
            <PhoneInput id="lead-phone" value={phone} onChange={setPhone} invalid={!!errors.phone} describedBy={errors.phone ? "lead-phone-err" : undefined} />
            {errors.phone && <p id="lead-phone-err" className="mt-1.5 text-sm text-[var(--danger)]">{errors.phone}</p>}
          </div>
          <div>
            <label htmlFor="lead-comment" className="label">What would you like to get? <span className="font-normal text-muted">(optional)</span></label>
            <textarea id="lead-comment" name="comment" rows={3} maxLength={500} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="E.g. online booking for a salon with 4 stylists" className="field resize-none" />
          </div>
          <div>
            <Consent id="lead-consent" checked={consent} onChange={setConsent} />
            {errors.consent && <p id="lead-consent-err" className="mt-1.5 text-sm text-[var(--danger)]">{errors.consent}</p>}
          </div>
          {formError && <p role="alert" className="rounded-2xl bg-accent-soft p-4 text-sm font-medium">{formError}</p>}
          <p className="-mt-2 text-xs text-muted"><span aria-hidden="true" className="text-accent">*</span> Required fields</p>
          <button type="submit" disabled={sending} className="btn-primary min-h-14 text-base disabled:opacity-60">
            {sending ? "Sending…" : contact.submit}
          </button>
          <p className="text-center text-sm text-muted">{contact.responsePromise} during business hours (CET)</p>
        </form>
      </div>
    </section>
  );
}
