import { market } from "@/config/markets";
import { studio, t } from "@/content";
import { mapOpenUrl, mapRouteUrl } from "@/lib/maps";
import MapEmbed from "./MapEmbed";
import Reveal from "./Reveal";

/** Контакты и карта (Приоритет 1, п. 12). */
export default function Contacts() {
  const c = studio.contacts;
  return (
    <section id="contacts" aria-labelledby="contacts-title" className="section bg-surface">
      <div className="container-x grid gap-10 md:grid-cols-[1fr_1.3fr] md:gap-12">
        <Reveal>
          <p className="eyebrow mb-4">{t.sections.contacts.eyebrow}</p>
          <h2 id="contacts-title" className="h-section">{t.sections.contacts.title}</h2>
          <dl className="mt-10 space-y-6">
            <div>
              <dt className="text-sm text-muted">{t.sections.contacts.address}</dt>
              <dd className="mt-1 text-lg font-semibold">{c.address}</dd>
              <dd className="text-sm text-muted">{c.addressNote}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">{t.sections.contacts.howToFind}</dt>
              <dd className="mt-1 leading-relaxed">{c.howToFind}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">{t.sections.contacts.hours}</dt>
              <dd className="mt-1 text-lg font-semibold">{c.hours}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">{t.sections.contacts.phone}</dt>
              <dd className="mt-1 text-lg font-semibold"><a href={c.phoneHref}>{c.phone}</a></dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={mapRouteUrl()} target="_blank" rel="noopener noreferrer" className="btn-primary">
              {market.map.routeLabel}
            </a>
            <a href={mapOpenUrl()} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              {market.map.openLabel}
            </a>
          </div>
        </Reveal>
        <MapEmbed />
      </div>
    </section>
  );
}
