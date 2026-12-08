"use client";

import { useEffect } from "react";
import { usePanel, type Toast } from "./store";

export default function Toasts() {
  const { state } = usePanel();
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex flex-col items-center gap-2 px-4 md:bottom-6 md:items-end md:pr-6">
      {state.toasts.map((t) => (
        <ToastItem key={t.id} toast={t} />
      ))}
    </div>
  );
}

function ToastItem({ toast }: { toast: Toast }) {
  const { dispatch } = usePanel();
  useEffect(() => {
    const id = setTimeout(() => dispatch({ type: "untoast", id: toast.id }), 3500);
    return () => clearTimeout(id);
  }, [toast.id, dispatch]);
  return (
    <div role="status" className="pointer-events-auto flex max-w-sm items-center gap-3 rounded-2xl bg-ink px-4 py-3 text-sm text-bg shadow-xl">
      <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-[var(--good)] text-xs text-white">✓</span>
      {toast.text}
    </div>
  );
}
