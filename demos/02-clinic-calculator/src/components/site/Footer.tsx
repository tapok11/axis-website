import Link from "next/link";
import { studio, t } from "@/content";

export default function Footer() {
  const { contacts, brand, nav, ui } = studio;
  return (
    <footer className="bg-dark px-5 pt-16 pb-32 text-dark-ink md:px-10 md:pb-12">
      <div className="container-x">
        <p className="h-display text-[22vw] leading-[0.8] tracking-[-0.05em] opacity-95 md:text-[180px]" aria-hidden="true">
          {brand.shortName}
        </p>
        <div className="mt-12 grid gap-10 border-t border-white/15 pt-10 text-sm md:grid-cols-3">
          <nav aria-label={t.navFooter}>
            <p className="mb-4 text-xs font-semibold tracking-[0.18em] uppercase opacity-60">{t.footer.sections}</p>
            <ul className="space-y-2.5">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="opacity-85 hover:opacity-100">{n.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/calculator" className="opacity-85 hover:opacity-100">{t.footer.calculator}</Link>
              </li>
            </ul>
          </nav>
          <div>
            <p className="mb-4 text-xs font-semibold tracking-[0.18em] uppercase opacity-60">{t.footer.hours}</p>
            <p className="opacity-85">{contacts.hours}</p>
            <p className="mt-2 opacity-85">{brand.license}</p>
            <p className="mt-2 opacity-85">{contacts.address}</p>
          </div>
          <div>
            <p className="mb-4 text-xs font-semibold tracking-[0.18em] uppercase opacity-60">{t.footer.contact}</p>
            <ul className="space-y-2.5">
              <li><a href={contacts.phoneHref} className="opacity-85 hover:opacity-100">{contacts.phone}</a></li>
              {contacts.whatsapp && <li><a href={contacts.whatsapp} target="_blank" rel="noopener noreferrer" className="opacity-85 hover:opacity-100">WhatsApp</a></li>}
              {contacts.telegram && <li><a href={contacts.telegram} target="_blank" rel="noopener noreferrer" className="opacity-85 hover:opacity-100">Telegram</a></li>}
              {contacts.instagram && <li><a href={contacts.instagram} target="_blank" rel="noopener noreferrer" className="opacity-85 hover:opacity-100">Instagram</a></li>}
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs opacity-60 md:flex-row md:justify-between">
          <p>© {brand.name}. {brand.demoNote}</p>
          <p className="flex gap-4">
            <Link href="/privacy" className="hover:opacity-100">{t.footer.privacy}</Link>
            <span>{ui.madeBy}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
