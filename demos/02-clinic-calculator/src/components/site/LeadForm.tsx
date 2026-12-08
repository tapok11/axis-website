"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { studio } from "@/content";
import { isPhoneComplete } from "@/lib/format";
import { ERROR_TEXT, postJson } from "@/lib/api";
import PhoneInput from "@/components/forms/PhoneInput";
import Consent from "@/components/forms/Consent";
import Honeypot from "@/components/forms/Honeypot";
import Reveal from "./Reveal";

/**
 * Форма «Остались вопросы?».
 * Проверка в браузере — для удобства; настоящая проверка, антиспам
 * и уведомление владельцу — на сервере (/api/lead).
 */
export default function LeadForm() {
  const { leadForm } = studio;
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [consent, setConsent] = useState(false);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState("");

  async function submit(e: FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = "Укажите имя — минимум 2 буквы";
    if (!isPhoneComplete(phone)) next.phone = "Проверьте номер телефона";
    if (!consent) next.consent = "Нужно согласие на обработку данных";
    setErrors(next);
    setFormError("");
    if (Object.keys(next).length) return;
    setSending(true);
    const { status, data } = await postJson("/api/lead", { name, phone, comment, consent, company: trap });
    setSending(false);
    if (status === 200 || status === 201) return router.push("/thanks");
    setFormError(ERROR_TEXT[String(data.error)] ?? ERROR_TEXT.server_error);
  }

  return (
    <section data-hide-sticky-cta id="contact-form" aria-labelledby="lead-title" className="section">
      <div className="container-x grid gap-10 md:grid-cols-2 md:gap-16">
        <Reveal>
          <p className="eyebrow mb-4">Заявка</p>
          <h2 id="lead-title" className="h-section">{leadForm.title}</h2>
          <p className="mt-5 max-w-[40ch] leading-relaxed text-muted">{leadForm.text}</p>
          <p className="mt-8 inline-flex items-center gap-3 rounded-full bg-accent-soft px-5 py-3 text-sm font-semibold">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
            </span>
            {leadForm.responsePromise}
          </p>
        </Reveal>

        <form onSubmit={submit} noValidate className="card relative flex flex-col gap-5 p-6 md:p-8">
          <Honeypot value={trap} onChange={setTrap} />
          <div>
            <label htmlFor="lead-name" className="label">{leadForm.nameLabel}</label>
            <input
              id="lead-name"
              name="name"
              autoComplete="given-name"
              required
              maxLength={50}
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={!!errors.name || undefined}
              aria-describedby={errors.name ? "lead-name-err" : undefined}
              className="field"
            />
            {errors.name && <p id="lead-name-err" className="mt-1.5 text-sm text-accent">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="lead-phone" className="label">{leadForm.phoneLabel}</label>
            <PhoneInput id="lead-phone" value={phone} onChange={setPhone} invalid={!!errors.phone} describedBy={errors.phone ? "lead-phone-err" : undefined} />
            {errors.phone && <p id="lead-phone-err" className="mt-1.5 text-sm text-accent">{errors.phone}</p>}
          </div>
          <div>
            <label htmlFor="lead-comment" className="label">{leadForm.commentLabel}</label>
            <textarea id="lead-comment" name="comment" rows={3} maxLength={500} value={comment} onChange={(e) => setComment(e.target.value)} className="field resize-none" />
          </div>
          <div>
            <Consent id="lead-consent" checked={consent} onChange={setConsent} />
            {errors.consent && <p className="mt-1.5 text-sm text-accent">{errors.consent}</p>}
          </div>
          {formError && <p role="alert" className="rounded-2xl bg-accent-soft p-4 text-sm font-medium">{formError}</p>}
          <button type="submit" disabled={sending} className="btn-primary min-h-14 text-base disabled:opacity-60">
            {sending ? "Отправляем…" : leadForm.submit}
          </button>
          <p className="text-center text-sm text-muted">{leadForm.responsePromise}</p>
        </form>
      </div>
    </section>
  );
}
