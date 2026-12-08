import Link from "next/link";
import { site } from "@/content";
import { directContacts } from "@/lib/demos";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-line px-5 pt-14 pb-28 md:px-10 md:pb-12">
      <div className="container-x grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-muted">{site.brand.tagline}. Работаем онлайн по всему Казахстану.</p>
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
            {directContacts.whatsapp && (
              <li><a href={`https://wa.me/${directContacts.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-ink">WhatsApp</a></li>
            )}
            {directContacts.telegram && (
              <li><a href={`https://t.me/${directContacts.telegram}`} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-ink">Telegram</a></li>
            )}
            <li><Link href="/privacy" className="text-muted hover:text-ink">Политика конфиденциальности</Link></li>
          </ul>
        </div>
      </div>
      <div className="container-x mt-12 flex flex-wrap justify-between gap-3 border-t border-line pt-6 text-xs text-muted">
        <span>Axis Website</span>
        <span>Демо на сайте работают на вымышленных данных</span>
      </div>
    </footer>
  );
}
