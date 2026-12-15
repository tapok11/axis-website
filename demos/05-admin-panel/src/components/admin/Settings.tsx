"use client";

import { useId } from "react";
import { text } from "@/content";
import type { Channel } from "@/content";
import { useAdmin } from "./store";
import { Hint, SectionTitle, Segmented, Switch } from "./ui";

export default function Settings() {
  const { state, dispatch } = useAdmin();
  const id = useId();
  const clean = (v: string) => v.replace(/[<>]/g, "").slice(0, 40);

  return (
    <div className="space-y-4 md:space-y-6">
      <SectionTitle title={text.settings.title} />
      <Hint>{text.tips.settings}</Hint>

      <div className="grid gap-4 md:gap-6 xl:grid-cols-2">
        <section aria-labelledby={`${id}-biz`} className="card space-y-4 p-5 md:p-6">
          <h3 id={`${id}-biz`} className="text-lg font-bold">{text.settings.business}</h3>
          <div>
            <label htmlFor={`${id}-name`} className="label">{text.settings.name}</label>
            <input id={`${id}-name`} className="field" value={state.business.name} maxLength={40} onChange={(e) => dispatch({ type: "business", patch: { name: clean(e.target.value) } })} />
          </div>
          <div>
            <label htmlFor={`${id}-owner`} className="label">{text.settings.owner}</label>
            <input id={`${id}-owner`} className="field" value={state.business.owner} maxLength={40} onChange={(e) => dispatch({ type: "business", patch: { owner: clean(e.target.value) } })} />
          </div>
        </section>

        <section aria-labelledby={`${id}-notify`} className="card space-y-4 p-5 md:p-6">
          <h3 id={`${id}-notify`} className="text-lg font-bold">{text.settings.notify}</h3>
          <p className="text-sm text-muted">{text.settings.notifyText}</p>
          <Segmented<Channel>
            label={text.settings.notify}
            value={state.notify}
            onChange={(c) => dispatch({ type: "notify", channel: c })}
            options={[
              { id: "whatsapp", label: "WhatsApp" },
              { id: "telegram", label: "Telegram" },
            ]}
          />
          <div className="border-t border-line pt-4">
            <p className="font-semibold">{text.settings.access}</p>
            <p className="mt-1 text-sm">{text.settings.accessOwner}</p>
            <p className="mt-1 text-sm text-muted">{text.settings.accessNote}</p>
          </div>
        </section>

        <section aria-labelledby={`${id}-hints`} className="card flex items-center justify-between gap-4 p-5 md:p-6">
          <div>
            <h3 id={`${id}-hints`} className="font-bold">{text.settings.hints}</h3>
            <p className="mt-1 text-sm text-muted">{text.settings.hintsText}</p>
          </div>
          <Switch on={state.hints} onChange={(v) => dispatch({ type: "hints", on: v })} label={text.settings.hints} />
        </section>

        <section aria-labelledby={`${id}-reset`} className="card flex items-center justify-between gap-4 p-5 md:p-6">
          <div>
            <h3 id={`${id}-reset`} className="font-bold">{text.settings.reset}</h3>
            <p className="mt-1 text-sm text-muted">{text.settings.resetText}</p>
          </div>
          <button type="button" onClick={() => dispatch({ type: "reset", now: Date.now() })} className="btn-ghost btn-sm shrink-0">
            {text.settings.reset}
          </button>
        </section>
      </div>

      <section aria-labelledby={`${id}-faq`} className="pt-10">
        <h3 id={`${id}-faq`} className="h-display text-2xl md:text-3xl">{text.settings.faqTitle}</h3>
        <div className="card mt-5 divide-y divide-line">
          {text.faq.map((f) => (
            <details key={f.q} className="group px-5 py-4 md:px-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="text-xl text-muted transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
