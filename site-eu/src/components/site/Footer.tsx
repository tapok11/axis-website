import Link from "next/link";
import { site } from "@/content";
import { contacts } from "@/lib/contacts";
import { MailIcon, TelegramIcon, WhatsAppIcon } from "./Messengers";
import CookieSettingsLink from "./CookieSettingsLink";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-line px-5 pt-14 pb-28 md:px-10 md:pb-12">
      <div className="container-x grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-muted">{site.footer.tagline}</p>
        </div>
        <nav aria-label="Site sections">
          <p className="eyebrow mb-4">Sections</p>
          <ul className="space-y-2.5 text-sm">
            {site.nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-muted hover:text-ink">{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="eyebrow mb-4">Contact</p>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/#contact" className="text-muted hover:text-ink">Send an inquiry</Link></li>
            {contacts.email && (
              <li>
                <a href={contacts.email.url} className="inline-flex min-h-11 items-center gap-2.5 text-muted hover:text-ink">
                  <MailIcon className="size-5 text-accent" /> {contacts.email.label}
                </a>
              </li>
            )}
            {contacts.whatsapp && (
              <li>
                <a href={contacts.whatsapp.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2.5 text-muted hover:text-ink">
                  <WhatsAppIcon className="size-5 text-[#25d366]" /> WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            )}
            {contacts.telegram && (
              <li>
                <a href={contacts.telegram.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2.5 text-muted hover:text-ink">
                  <TelegramIcon className="size-5 text-[#29a9eb]" /> Telegram<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="container-x mt-12 flex flex-col gap-4 border-t border-line pt-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <ul className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Legal">
          <li>© Axis Website</li>
          <li><Link href="/privacy" className="hover:text-ink">Privacy Policy</Link></li>
          <li><Link href="/legal" className="hover:text-ink">Legal Notice</Link></li>
          <li><CookieSettingsLink /></li>
        </ul>
        <p>{site.footer.disclaimer}</p>
      </div>
    </footer>
  );
}
