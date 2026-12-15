import Link from "next/link";
import { site } from "@/content";
import { contacts } from "@/lib/contacts";
import { TelegramIcon, WhatsAppIcon } from "./Messengers";
import Founder from "./Founder";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-line px-5 pt-14 pb-28 md:px-10 md:pb-12">
      <div className="container-x grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-muted">{site.brand.tagline}. Алматы, работаем по всему Казахстану.</p>
          <Founder compact className="mt-6" />
        </div>
        <nav aria-label="Разделы сайта">
          <p className="eyebrow mb-4">Разделы</p>
          <ul className="space-y-2.5 text-sm">
            {site.nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-muted hover:text-ink">{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="eyebrow mb-4">Связаться</p>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/#contact" className="text-muted hover:text-ink">Оставить заявку</Link></li>
            {contacts.whatsapp && (
              <li>
                <a href={contacts.whatsapp.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2.5 text-muted hover:text-ink">
                  <WhatsAppIcon className="size-5 text-[#25d366]" /> WhatsApp
                </a>
              </li>
            )}
            {contacts.telegram && (
              <li>
                <a href={contacts.telegram.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2.5 text-muted hover:text-ink">
                  <TelegramIcon className="size-5 text-[#29a9eb]" /> Telegram
                </a>
              </li>
            )}
            <li><Link href="/privacy" className="text-muted hover:text-ink">Политика конфиденциальности</Link></li>
          </ul>
        </div>
      </div>
      <div className="container-x mt-12 flex flex-wrap justify-between gap-3 border-t border-line pt-6 text-sm text-muted">
        <span>Axis Website</span>
        <span className="max-w-[60ch]">{site.demosNote}</span>
      </div>
    </footer>
  );
}
