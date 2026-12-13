import Link from "next/link";
import { shop, ui } from "@/content";
import Logo from "./Logo";

export default function Footer() {
  const axis = process.env.NEXT_PUBLIC_AXIS_URL;
  return (
    <footer className="border-t border-line px-5 pt-12 pb-28 md:px-10 md:pb-12">
      <div className="container-x grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-muted">{shop.brand.tagline}. {shop.contacts.hours}.</p>
        </div>
        <nav aria-label={ui.navFooter}>
          <p className="eyebrow mb-3">{ui.footer.sections}</p>
          <ul className="space-y-1 text-[15px]">
            <li><Link href="/#catalog" className="inline-block py-1.5 text-muted hover:text-ink">{ui.footer.catalog}</Link></li>
            <li><Link href="/#delivery" className="inline-block py-1.5 text-muted hover:text-ink">{ui.footer.delivery}</Link></li>
            <li><Link href="/checkout" className="inline-block py-1.5 text-muted hover:text-ink">{ui.footer.checkout}</Link></li>
          </ul>
        </nav>
        <div>
          <p className="eyebrow mb-3">{ui.footer.info}</p>
          <ul className="space-y-1 text-[15px]">
            <li className="py-1.5 text-muted">{shop.contacts.address}</li>
            <li><Link href="/privacy" className="inline-block py-1.5 text-muted hover:text-ink">{ui.footer.privacy}</Link></li>
          </ul>
        </div>
      </div>
      <div className="container-x mt-10 flex flex-wrap justify-between gap-3 border-t border-line pt-6 text-sm text-muted">
        <span>{ui.footer.demo}</span>
        {axis ? (
          <a href={axis} className="underline-offset-4 hover:underline">{ui.footer.madeBy}</a>
        ) : (
          <span>{ui.footer.madeBy}</span>
        )}
      </div>
    </footer>
  );
}
