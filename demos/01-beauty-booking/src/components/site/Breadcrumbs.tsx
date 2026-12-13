import Link from "next/link";
import { studio, t } from "@/content";

export default function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  const all = [{ label: studio.ui.home, href: "/" }, ...items];
  return (
    <nav aria-label={t.breadcrumbs} className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-2">
        {all.map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.href && i < all.length - 1 ? (
              <Link href={item.href} className="hover:text-ink">{item.label}</Link>
            ) : (
              <span aria-current="page" className="text-ink">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
