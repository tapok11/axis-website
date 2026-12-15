"use client";

import { useEffect, useId, useRef, useState } from "react";
import { content, text } from "@/content";
import { useAdmin } from "./store";
import { Icon } from "./ui";

/** «+ Добавить запись»: клиент позвонил или написал — владелец заносит запись за 10 секунд */
export default function AddBooking({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { state, dispatch } = useAdmin();
  const id = useId();
  const services = state.catalog.filter((c) => c.group === "services" && c.available);
  const taken = new Set(state.bookings.filter((b) => b.kind === "booking" && b.status !== "cancelled").map((b) => b.time));
  const free = content.business.slots.filter((s) => !taken.has(s));

  const [client, setClient] = useState("");
  const [serviceId, setServiceId] = useState(services[0]?.id ?? "");
  const [master, setMaster] = useState(content.business.masters[0]);
  const [time, setTime] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const activeService = services.some((s) => s.id === serviceId) ? serviceId : services[0]?.id ?? "";
  const activeTime = free.includes(time) ? time : free[0] ?? "";

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const name = client.replace(/[<>]/g, "").trim();
    if (name.length < 2) return setError(true);
    if (!activeTime || !activeService) return;
    dispatch({ type: "add", client: name.slice(0, 40), serviceId: activeService, master, time: activeTime, now: Date.now() });
    setClient("");
    setError(false);
    onClose();
  }

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby={`${id}-title`}
      className="m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-y-auto rounded-t-3xl border border-line bg-surface p-0 text-ink md:m-auto md:max-w-lg md:rounded-3xl"
    >
      <form onSubmit={submit} noValidate className="p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] md:p-7">
        <div className="flex items-start justify-between gap-4">
          <h2 id={`${id}-title`} className="h-display text-2xl">{text.add.title}</h2>
          <button type="button" onClick={onClose} className="grid size-11 shrink-0 place-items-center rounded-full border border-line" aria-label={text.add.cancel}>
            <Icon name="close" />
          </button>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted">{text.add.text}</p>

        <div className="mt-5 space-y-4">
          <div>
            <label htmlFor={`${id}-client`} className="label">{text.add.client}</label>
            <input
              id={`${id}-client`}
              className="field"
              value={client}
              maxLength={40}
              autoComplete="off"
              placeholder={text.add.clientPlaceholder}
              aria-invalid={error}
              aria-describedby={error ? `${id}-err` : undefined}
              onChange={(e) => {
                setClient(e.target.value);
                if (error) setError(false);
              }}
            />
            {error && <p id={`${id}-err`} className="mt-1.5 text-sm text-critical">{text.add.nameError}</p>}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`${id}-service`} className="label">{text.add.service}</label>
              <select id={`${id}-service`} className="field" value={activeService} onChange={(e) => setServiceId(e.target.value)}>
                {services.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={`${id}-master`} className="label">{text.add.master}</label>
              <select id={`${id}-master`} className="field" value={master} onChange={(e) => setMaster(e.target.value)}>
                {content.business.masters.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </div>
          </div>
          <fieldset>
            <legend className="label">{text.add.time}</legend>
            {free.length ? (
              <div className="flex flex-wrap gap-2">
                {free.map((s) => (
                  <label key={s} className={`btn btn-sm cursor-pointer border tabular-nums has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent ${activeTime === s ? "border-transparent bg-accent text-accent-ink" : "border-line-strong"}`}>
                    <input type="radio" name="time" value={s} checked={activeTime === s} onChange={() => setTime(s)} className="sr-only" />
                    {s}
                  </label>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted">{text.add.noSlots}</p>
            )}
          </fieldset>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-2">
          <button type="button" onClick={onClose} className="btn-ghost">{text.add.cancel}</button>
          <button type="submit" disabled={!free.length} className="btn-primary">{text.add.save}</button>
        </div>
      </form>
    </dialog>
  );
}
