"use client";

import { useSyncExternalStore } from "react";
import { MAX_QTY, productById, type CartLine } from "@/lib/order";

/**
 * Корзина в localStorage: переживает перезагрузку страницы.
 * Маленькое внешнее хранилище + useSyncExternalStore, без лишних библиотек.
 */
const KEY = "koritsa-cart-v1";
const EMPTY: CartLine[] = [];
let lines: CartLine[] = EMPTY;
let loaded = false;
let drawerOpen = false;
const subs = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(KEY) || "[]");
    if (Array.isArray(raw))
      lines = raw
        .filter((l): l is CartLine => typeof l?.id === "string" && Number.isInteger(l?.qty) && !!productById(l.id))
        .map((l) => ({ id: l.id, qty: Math.min(Math.max(l.qty, 1), MAX_QTY) }));
  } catch {
    lines = EMPTY;
  }
}

const emit = () => subs.forEach((f) => f());
function subscribe(cb: () => void) {
  subs.add(cb);
  return () => {
    subs.delete(cb);
  };
}

function set(next: CartLine[]) {
  lines = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* приватный режим — корзина живёт до перезагрузки */
  }
  emit();
}

const qtyOf = (id: string) => lines.find((l) => l.id === id)?.qty ?? 0;
function setQty(id: string, qty: number) {
  const q = Math.min(Math.max(qty, 0), MAX_QTY);
  const exists = lines.some((l) => l.id === id);
  if (q === 0) return set(lines.filter((l) => l.id !== id));
  set(exists ? lines.map((l) => (l.id === id ? { ...l, qty: q } : l)) : [...lines, { id, qty: q }]);
}

export const cart = {
  add: (id: string) => setQty(id, qtyOf(id) + 1),
  dec: (id: string) => setQty(id, qtyOf(id) - 1),
  remove: (id: string) => setQty(id, 0),
  clear: () => set(EMPTY),
  open: () => {
    drawerOpen = true;
    emit();
  },
  close: () => {
    drawerOpen = false;
    emit();
  },
};

export function useCart() {
  return useSyncExternalStore(
    subscribe,
    () => {
      load();
      return lines;
    },
    () => EMPTY,
  );
}

export function useDrawer() {
  return useSyncExternalStore(subscribe, () => drawerOpen, () => false);
}
