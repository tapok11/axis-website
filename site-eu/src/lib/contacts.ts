/**
 * Direct studio contacts. Values from the owner; environment variables override them:
 *   NEXT_PUBLIC_CONTACT_EMAIL    — studio email (shown in contact, footer, privacy, legal; also receives inquiries by email)
 *   NEXT_PUBLIC_CONTACT_WHATSAPP — number digits with country code, e.g. 491512345678
 *   NEXT_PUBLIC_CONTACT_TELEGRAM — username without @
 * While a variable is empty, its button / line is hidden.
 */
const wa = (process.env.NEXT_PUBLIC_CONTACT_WHATSAPP ?? "").replace(/\D/g, "");
const tg = (process.env.NEXT_PUBLIC_CONTACT_TELEGRAM ?? "").replace(/^@/, "").trim();
// Рабочая почта студии (дал владелец 2026-12-13)
export const STUDIO_EMAIL = "axis.webstudio.us@gmail.com";
const email = (process.env.NEXT_PUBLIC_CONTACT_EMAIL || STUDIO_EMAIL).trim();

const WA_TEXT = "Hello! I’d like to discuss a website for my business.";

export const contacts = {
  whatsapp: wa.length >= 8 ? { label: `+${wa}`, url: `https://wa.me/${wa}?text=${encodeURIComponent(WA_TEXT)}` } : null,
  telegram: /^[A-Za-z0-9_]{4,32}$/.test(tg) ? { label: `@${tg}`, url: `https://t.me/${tg}` } : null,
  email: /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) ? { label: email, url: `mailto:${email}` } : null,
};

export const hasMessengers = Boolean(contacts.whatsapp || contacts.telegram);
export const hasDirectContacts = Boolean(contacts.email || hasMessengers);

/**
 * Legal notice (Impressum) details: owner and city from the owner, overridable via NEXT_PUBLIC_LEGAL_*.
 * VAT ID is shown only when set.
 */
const v = (name: string) => (process.env[name] ?? "").trim();
export const legalInfo = {
  owner: v("NEXT_PUBLIC_LEGAL_OWNER") || "Taiyp",
  address: v("NEXT_PUBLIC_LEGAL_ADDRESS") || "Almaty, Kazakhstan",
  vatId: v("NEXT_PUBLIC_LEGAL_VAT_ID") || null,
  email: contacts.email?.label || "[Your Business Email]",
};
