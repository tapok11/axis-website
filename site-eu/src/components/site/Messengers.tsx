import { contacts } from "@/lib/contacts";

export function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.1-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1 2.7.2.2 1.9 2.9 4.6 4 1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z" />
    </svg>
  );
}

export function TelegramIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M21.4 4.1 2.9 11.3c-1.3.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.2-2.2 4.6 3.4c.9.5 1.5.2 1.7-.8l3.1-14.5c.3-1.3-.5-1.9-1.2-1.6ZM9.5 14.6l-.4 4-1.4-4.6L18.2 7.4c.5-.3.9-.1.5.2l-9.2 7Z" />
    </svg>
  );
}

export function MailIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Email / WhatsApp / Telegram buttons next to the form. */
export function MessengerButtons({ className = "" }: { className?: string }) {
  if (!contacts.email && !contacts.whatsapp && !contacts.telegram) return null;
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {contacts.email && (
        <a className="btn-ghost" href={contacts.email.url}>
          <MailIcon className="size-5 text-accent" /> {contacts.email.label}
        </a>
      )}
      {contacts.whatsapp && (
        <a className="btn-ghost" href={contacts.whatsapp.url} {...ext}>
          <WhatsAppIcon className="size-5 text-[#25d366]" /> Message on WhatsApp
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
      {contacts.telegram && (
        <a className="btn-ghost" href={contacts.telegram.url} {...ext}>
          <TelegramIcon className="size-5 text-[#29a9eb]" /> Message on Telegram
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
    </div>
  );
}

/** Round 48×48 icon buttons for the mobile bottom bar. */
export function MessengerIcons() {
  return (
    <>
      {contacts.whatsapp && (
        <a href={contacts.whatsapp.url} {...ext} aria-label="Message us on WhatsApp (opens in a new tab)" className="grid size-12 shrink-0 place-items-center rounded-full bg-[#25d366] text-[#0c0c0f] active:scale-95">
          <WhatsAppIcon className="size-6" />
        </a>
      )}
      {contacts.telegram && (
        <a href={contacts.telegram.url} {...ext} aria-label="Message us on Telegram (opens in a new tab)" className="grid size-12 shrink-0 place-items-center rounded-full bg-[#29a9eb] text-white active:scale-95">
          <TelegramIcon className="size-6" />
        </a>
      )}
    </>
  );
}
