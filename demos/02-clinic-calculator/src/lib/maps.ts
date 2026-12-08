import { market } from "@/config/markets";
import { studio } from "@/content";

const { lat, lon, citySlug, address } = studio.contacts;

/** Ссылка «открыть на карте» для активного рынка. */
export function mapOpenUrl(): string {
  if (market.map.provider === "2gis") return `https://2gis.kz/${citySlug}/geo/${lon}%2C${lat}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

/** Ссылка «построить маршрут». */
export function mapRouteUrl(): string {
  if (market.map.provider === "2gis") return `https://2gis.kz/${citySlug}/directions/points/%7C${lon}%2C${lat}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`;
}

/** Адрес встраиваемой карты (iframe). */
export function mapEmbedUrl(): string {
  if (market.map.provider === "2gis") {
    const options = { pos: { lat, lon, zoom: 16 }, opt: { city: citySlug }, org: "" };
    return `https://widgets.2gis.com/widget?type=firmsonmap&options=${encodeURIComponent(JSON.stringify(options))}`;
  }
  return `https://maps.google.com/maps?q=${lat},${lon}&z=16&output=embed`;
}
