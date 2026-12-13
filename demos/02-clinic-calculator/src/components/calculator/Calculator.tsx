"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { gsap } from "gsap";
import { studio, t as ui, fill } from "@/content";

const STEP = studio.calculator.roundStep ?? 1000;
import { calculate, findTreatment } from "@/lib/calculator";
import { formatPrice, isPhoneComplete } from "@/lib/format";
import { ERROR_TEXT, postJson } from "@/lib/api";
import PhoneInput from "@/components/forms/PhoneInput";
import Consent from "@/components/forms/Consent";
import Honeypot from "@/components/forms/Honeypot";

/** Плавно «докручивает» число до нового значения (GSAP). */
function AnimatedPrice({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const current = useRef(value);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { v: current.current };
    const tween = gsap.to(state, {
      v: value,
      duration: reduce ? 0 : 0.6,
      ease: "power3.out",
      onUpdate: () => {
        el.textContent = formatPrice(Math.round(state.v / STEP) * STEP, false);
      },
    });
    current.current = value;
    return () => {
      tween.kill();
    };
  }, [value]);
  return <span ref={ref}>{formatPrice(value, false)}</span>;
}

export default function Calculator({ headingId = "calc-title" }: { headingId?: string }) {
  const router = useRouter();
  const { calculator, leadForm } = studio;
  const [treatmentId, setTreatmentId] = useState(calculator.treatments[0].id);
  const t = findTreatment(treatmentId)!;
  const [optionId, setOptionId] = useState(t.options[Math.min(1, t.options.length - 1)].id);
  const [units, setUnits] = useState(1);
  const [addonIds, setAddonIds] = useState<string[]>([]);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [sending, setSending] = useState(false);

  // Предвыбор услуги из ссылки /calculator?t=implant
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("t");
    if (id && findTreatment(id)) pickTreatment(id);
  }, []);

  function pickTreatment(id: string) {
    const next = findTreatment(id)!;
    setTreatmentId(id);
    setOptionId(next.options[Math.min(1, next.options.length - 1)].id);
    setUnits(1);
    setAddonIds([]);
  }

  const toggleAddon = (id: string) => setAddonIds((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]));
  const result = calculate({ treatmentId, optionId, units, addonIds });

  async function submit(e: FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = ui.errors.name;
    if (!isPhoneComplete(phone)) next.phone = ui.errors.phone;
    if (!consent) next.consent = ui.errors.consent;
    setErrors(next);
    setFormError("");
    if (Object.keys(next).length) return;
    setSending(true);
    const { status, data } = await postJson("/api/lead", {
      name,
      phone,
      consent,
      company: trap,
      comment: "",
      calc: { treatmentId, optionId, units, addonIds },
    });
    setSending(false);
    if (status === 200 || status === 201) return router.push("/thanks");
    setFormError(ERROR_TEXT[String(data.error)] ?? ERROR_TEXT.server_error);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-start">
      {/* Параметры */}
      <div className="card p-5 md:p-8">
        <h2 id={headingId} className="h-display text-3xl md:text-4xl">{calculator.title}</h2>

        <fieldset className="mt-7">
          <legend className="label mb-3">{ui.calc.what}</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {calculator.treatments.map((x) => (
              <button
                key={x.id}
                type="button"
                aria-pressed={treatmentId === x.id}
                onClick={() => pickTreatment(x.id)}
                className={`rounded-2xl border p-3.5 text-left transition-[border-color,background-color,transform] duration-200 active:scale-[0.98] ${
                  treatmentId === x.id ? "border-accent bg-accent-soft" : "border-line bg-surface hover:border-ink/30"
                }`}
              >
                <span className="block text-[15px] font-semibold">{x.name}</span>
                <span className="mt-0.5 block text-xs text-muted">{x.short}</span>
              </button>
            ))}
          </div>
        </fieldset>

        {t.unitLabel && (
          <div className="mt-7">
            <label htmlFor="calc-units" className="label">{t.unitLabel}</label>
            <div className="flex items-center gap-4">
              <button type="button" aria-label={ui.calc.less} onClick={() => setUnits((u) => Math.max(1, u - 1))} className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line text-xl hover:bg-surface-2">−</button>
              <input
                id="calc-units"
                type="range"
                min={1}
                max={t.unitMax}
                value={units}
                onChange={(e) => setUnits(Number(e.target.value))}
                className="h-2 w-full cursor-pointer accent-[var(--accent)]"
                aria-valuetext={`${units}`}
              />
              <button type="button" aria-label={ui.calc.more} onClick={() => setUnits((u) => Math.min(t.unitMax, u + 1))} className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line text-xl hover:bg-surface-2">+</button>
              <output htmlFor="calc-units" className="h-display w-10 shrink-0 text-center text-3xl tabular-nums">{units}</output>
            </div>
          </div>
        )}

        <fieldset className="mt-7">
          <legend className="label mb-3">{t.optionLabel}</legend>
          <div className="grid gap-2">
            {t.options.map((o) => (
              <label
                key={o.id}
                className={`flex cursor-pointer items-center justify-between gap-4 rounded-2xl border p-4 transition-colors ${
                  optionId === o.id ? "border-accent bg-accent-soft" : "border-line bg-surface hover:border-ink/30"
                }`}
              >
                <span className="flex items-center gap-3">
                  <input type="radio" name="calc-option" value={o.id} checked={optionId === o.id} onChange={() => setOptionId(o.id)} className="h-5 w-5 accent-[var(--accent)]" />
                  <span>
                    <span className="block font-semibold">{o.label}</span>
                    {o.note && <span className="block text-sm text-muted">{o.note}</span>}
                  </span>
                </span>
                <span className="shrink-0 text-sm font-semibold whitespace-nowrap">
                  {formatPrice(o.price, false)}
                  {t.unitLabel && <span className="font-normal text-muted">{ui.calc.perUnit}</span>}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {t.addons.length > 0 && (
          <fieldset className="mt-7">
            <legend className="label mb-3">{ui.calc.extras}</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {t.addons.map((a) => (
                <label
                  key={a.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors ${
                    addonIds.includes(a.id) ? "border-accent bg-accent-soft" : "border-line bg-surface hover:border-ink/30"
                  }`}
                >
                  <input type="checkbox" checked={addonIds.includes(a.id)} onChange={() => toggleAddon(a.id)} className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--accent)]" />
                  <span className="text-sm">
                    <span className="block font-semibold">{a.label}</span>
                    <span className="text-muted">
                      {a.note ? `${a.note} · ` : ""}+{formatPrice(a.price, false)}
                      {a.perUnit && t.unitLabel ? ui.calc.perUnit : ""}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {/* Мобильная плашка с итогом: видна, пока человек настраивает расчёт */}
        {result && (
          <div className="sticky bottom-3 z-10 mt-6 flex items-center justify-between gap-3 rounded-2xl bg-dark p-3 pl-4 text-dark-ink shadow-[0_16px_40px_-16px_rgb(0_0_0/0.5)] lg:hidden">
            <span className="text-sm leading-tight">
              <span className="block text-xs opacity-70">{ui.calc.approx}</span>
              <span className="font-semibold tabular-nums">{formatPrice(result.min, false)} – {formatPrice(result.max, false)}</span>
            </span>
            <a href={`#${headingId}-result`} className="btn-primary min-h-11 shrink-0 px-4 text-sm">{ui.calc.planShort}</a>
          </div>
        )}
      </div>

      {/* Итог и заявка */}
      <div id={`${headingId}-result`} className="scroll-mt-24 lg:sticky lg:top-24">
        <div className="overflow-hidden rounded-3xl bg-dark text-dark-ink">
          <div className="p-6 md:p-8" aria-live="polite">
            <p className="text-sm opacity-70">{ui.calc.estimate} · {t.name}</p>
            {result && (
              <>
                <p className="h-display mt-2 text-4xl tabular-nums md:text-5xl">
                  <AnimatedPrice value={result.min} />
                  <span className="opacity-50"> – </span>
                  <AnimatedPrice value={result.max} />
                </p>
                <p className="mt-3 inline-flex rounded-full bg-white/10 px-3 py-1.5 text-sm">
                  {fill(ui.calc.installment, { monthly: formatPrice(result.monthly, false), months: String(calculator.installmentMonths) })}
                </p>
                <dl className="mt-6 space-y-2 border-t border-white/15 pt-5 text-sm">
                  <div className="flex justify-between gap-4"><dt className="opacity-70">{t.optionLabel}</dt><dd className="text-right font-medium">{result.optionLabel}</dd></div>
                  {t.unitLabel && <div className="flex justify-between gap-4"><dt className="opacity-70">{ui.calc.quantity}</dt><dd className="font-medium">{result.units}</dd></div>}
                  {result.addons.length > 0 && <div className="flex justify-between gap-4"><dt className="opacity-70">{ui.calc.extras}</dt><dd className="text-right font-medium">{result.addons.join(", ")}</dd></div>}
                  <div className="flex justify-between gap-4"><dt className="opacity-70">{ui.calc.duration}</dt><dd className="font-medium">{t.duration}</dd></div>
                </dl>
              </>
            )}
            <p className="mt-5 text-xs leading-relaxed opacity-60">{calculator.note}</p>
          </div>

          <form onSubmit={submit} noValidate className="relative flex flex-col gap-4 bg-surface p-6 text-ink md:p-8">
            <Honeypot value={trap} onChange={setTrap} />
            <p className="font-semibold">{ui.calc.formTitle}</p>
            <div>
              <label htmlFor="calc-name" className="label">{leadForm.nameLabel}</label>
              <input id="calc-name" autoComplete="given-name" maxLength={50} value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name || undefined} aria-describedby={errors.name ? "calc-name-err" : undefined} className="field" />
              {errors.name && <p id="calc-name-err" className="mt-1.5 text-sm text-accent">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="calc-phone" className="label">{leadForm.phoneLabel}</label>
              <PhoneInput id="calc-phone" value={phone} onChange={setPhone} invalid={!!errors.phone} describedBy={errors.phone ? "calc-phone-err" : undefined} />
              {errors.phone && <p id="calc-phone-err" className="mt-1.5 text-sm text-accent">{errors.phone}</p>}
            </div>
            <div>
              <Consent id="calc-consent" checked={consent} onChange={setConsent} />
              {errors.consent && <p className="mt-1.5 text-sm text-accent">{errors.consent}</p>}
            </div>
            {formError && <p role="alert" className="rounded-2xl bg-accent-soft p-4 text-sm font-medium">{formError}</p>}
            <button type="submit" disabled={sending} className="btn-primary min-h-14 text-base disabled:opacity-60">
              {sending ? ui.sending : ui.calc.submit}
            </button>
            <p className="text-center text-sm text-muted">{leadForm.responsePromise}</p>
          </form>
        </div>
      </div>
    </div>
  );
}
