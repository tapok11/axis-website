/**
 * Cookie / tracking consent (GDPR, ePrivacy).
 * The choice is stored in localStorage. Any non-essential script (analytics, pixels)
 * must be loaded ONLY through `onConsent("analytics", load)` — never directly in the layout.
 * The site ships with no analytics at all; this is the gate for adding it later.
 */
export type ConsentCategory = "analytics" | "marketing";
export interface ConsentState {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  /** ISO date of the decision */
  date: string;
  version: 1;
}

const KEY = "axis-cookie-consent";
const EVENT = "axis-consent-change";
const OPEN_EVENT = "axis-consent-open";

export function readConsent(): ConsentState | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as ConsentState;
    return v && v.version === 1 ? v : null;
  } catch {
    return null;
  }
}

export function saveConsent(choice: { analytics: boolean; marketing: boolean }): ConsentState {
  const state: ConsentState = { necessary: true, ...choice, date: new Date().toISOString(), version: 1 };
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Private mode: the choice lives for this page view only
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: state }));
  return state;
}

export function hasConsent(category: ConsentCategory): boolean {
  return readConsent()?.[category] === true;
}

/** Runs `load` once, only after the visitor allowed `category`. */
export function onConsent(category: ConsentCategory, load: () => void): () => void {
  let done = false;
  const run = () => {
    if (!done && hasConsent(category)) {
      done = true;
      load();
    }
  };
  run();
  window.addEventListener(EVENT, run);
  return () => window.removeEventListener(EVENT, run);
}

export function subscribeConsent(cb: () => void): () => void {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

/** Re-opens the banner (footer link “Cookie settings”). */
export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}
export function subscribeConsentOpen(cb: () => void): () => void {
  window.addEventListener(OPEN_EVENT, cb);
  return () => window.removeEventListener(OPEN_EVENT, cb);
}

/** Banner visibility, so the mobile sticky bar can step aside. */
export const BANNER_EVENT = "axis-consent-banner";
