import { market } from "@/config/markets";
import { shop, ui, fill } from "@/content";
import { formatPrice } from "@/lib/format";
import { mapOpenUrl, mapRouteUrl } from "@/lib/maps";
import MapEmbed from "./MapEmbed";

export default function Delivery() {
  const D = ui.sections.delivery;
  const { delivery, contacts } = shop;
  const cards = [
    { title: D.zoneTitle, text: fill(D.zoneText, { zones: delivery.zones, fee: formatPrice(delivery.fee), free: formatPrice(delivery.freeFrom) }) },
    { title: D.pickupTitle, text: fill(D.pickupText, { hours: contacts.hours }) },
    { title: D.slotsTitle, text: fill(D.slotsText, { n: delivery.leadHours }) },
  ];
  return (
    <section id="delivery" aria-labelledby="delivery-title" className="section">
      <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="eyebrow mb-3">{D.eyebrow}</p>
          <h2 id="delivery-title" className="h-section">{D.title}</h2>
          <ul className="mt-8 space-y-3">
            {cards.map((c) => (
              <li key={c.title} className="rounded-3xl border border-line bg-surface p-5">
                <h3 className="text-lg font-semibold">{c.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{c.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[15px] font-medium">{contacts.address}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href={mapOpenUrl()} target="_blank" rel="noopener noreferrer" className="btn-ghost">{market.map.openLabel}</a>
            <a href={mapRouteUrl()} target="_blank" rel="noopener noreferrer" className="btn-ghost">{market.map.routeLabel}</a>
          </div>
        </div>
        <MapEmbed />
      </div>
    </section>
  );
}
