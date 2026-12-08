"use client";

import { services, type Channel } from "@/data/demo";
import { usePanel, type Settings as S } from "./store";

const TEMPLATE_LABELS: Record<keyof S["templates"], { title: string; hint: string }> = {
  review: { title: "Просьба оценить визит", hint: "Уходит через N часов после визита" },
  positive: { title: "Ответ на высокую оценку", hint: "Вместе с кнопкой «Оставить отзыв в 2GIS»" },
  negative: { title: "Ответ на низкую оценку", hint: "Отзыв уходит владельцу, не на карты" },
  reminder: { title: "Напоминание о повторном визите", hint: "Когда прошёл цикл услуги" },
};

export default function Settings() {
  const { state, dispatch } = usePanel();
  const { settings } = state;
  const set = (patch: Partial<S>) => dispatch({ type: "settings", patch });

  return (
    <div className="grid gap-4 xl:grid-cols-[1fr_1.3fr]">
      <div className="space-y-4">
        <section className="panel-card p-5 md:p-6" aria-labelledby="ch-title">
          <h2 id="ch-title" className="text-lg font-semibold tracking-[-0.02em]">Канал сообщений</h2>
          <p className="text-sm text-muted">Куда писать клиентам. Уведомления о негативе приходят владельцу туда же.</p>
          <div role="radiogroup" aria-labelledby="ch-title" className="mt-4 grid grid-cols-2 gap-2">
            {(["whatsapp", "telegram"] as Channel[]).map((c) => (
              <button
                key={c}
                type="button"
                role="radio"
                aria-checked={settings.channel === c}
                onClick={() => set({ channel: c })}
                className={`rounded-2xl border p-4 text-left transition-colors ${settings.channel === c ? "border-accent bg-accent-soft" : "border-line hover:bg-surface-2"}`}
              >
                <span className="block font-semibold">{c === "whatsapp" ? "WhatsApp" : "Telegram"}</span>
                <span className="text-sm text-muted">{c === "whatsapp" ? "Привычнее клиентам в Казахстане" : "Бесплатно, бот за 5 минут"}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="panel-card p-5 md:p-6" aria-labelledby="rules-title">
          <h2 id="rules-title" className="text-lg font-semibold tracking-[-0.02em]">Правила бота отзывов</h2>
          <label className="mt-4 block">
            <span className="label">В 2GIS отправлять от оценки</span>
            <select className="field" value={settings.threshold} onChange={(e) => set({ threshold: Number(e.target.value) })}>
              <option value={4}>4 и 5 звёзд</option>
              <option value={5}>Только 5 звёзд</option>
            </select>
          </label>
          <label className="mt-4 block">
            <span className="label">Спросить оценку через</span>
            <select className="field" value={settings.delayHours} onChange={(e) => set({ delayHours: Number(e.target.value) })}>
              {[1, 2, 3, 24].map((h) => (
                <option key={h} value={h}>
                  {h === 24 ? "на следующий день" : `${h} ч после визита`}
                </option>
              ))}
            </select>
          </label>
        </section>

        <section className="panel-card p-5 md:p-6" aria-labelledby="cyc-title">
          <h2 id="cyc-title" className="text-lg font-semibold tracking-[-0.02em]">Циклы услуг</h2>
          <p className="text-sm text-muted">Через сколько дней клиенту обычно пора снова.</p>
          <ul className="mt-4 space-y-2">
            {services.map((s) => (
              <li key={s.id} className="flex items-center justify-between gap-3">
                <label htmlFor={`cyc-${s.id}`} className="text-sm">{s.name}</label>
                <span className="flex items-center gap-2">
                  <input
                    id={`cyc-${s.id}`}
                    type="number"
                    min={7}
                    max={120}
                    value={settings.cycles[s.id]}
                    onChange={(e) => {
                      const v = Math.max(7, Math.min(120, Number(e.target.value) || 7));
                      dispatch({ type: "cycle", id: s.id, days: v });
                    }}
                    className="field w-20 py-2 text-center text-sm"
                  />
                  <span className="text-sm text-muted">дн.</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="panel-card h-fit p-5 md:p-6" aria-labelledby="tpl-title">
        <h2 id="tpl-title" className="text-lg font-semibold tracking-[-0.02em]">Тексты сообщений</h2>
        <p className="text-sm text-muted">
          Можно менять. Подстановки: <code className="rounded bg-surface-2 px-1">{"{name}"}</code>{" "}
          <code className="rounded bg-surface-2 px-1">{"{master}"}</code> <code className="rounded bg-surface-2 px-1">{"{service}"}</code>{" "}
          <code className="rounded bg-surface-2 px-1">{"{days}"}</code> <code className="rounded bg-surface-2 px-1">{"{link}"}</code>
        </p>
        <div className="mt-4 space-y-4">
          {(Object.keys(TEMPLATE_LABELS) as (keyof S["templates"])[]).map((k) => (
            <label key={k} className="block">
              <span className="label">{TEMPLATE_LABELS[k].title}</span>
              <textarea
                rows={3}
                maxLength={400}
                value={settings.templates[k]}
                onChange={(e) => dispatch({ type: "template", key: k, value: e.target.value })}
                className="field resize-y text-[15px] leading-relaxed"
              />
              <span className="mt-1 block text-xs text-muted">{TEMPLATE_LABELS[k].hint}</span>
            </label>
          ))}
        </div>
        <button type="button" className="btn-ghost mt-6 min-h-11 text-sm" onClick={() => dispatch({ type: "reset" })}>
          Сбросить демо-данные
        </button>
      </section>
    </div>
  );
}
