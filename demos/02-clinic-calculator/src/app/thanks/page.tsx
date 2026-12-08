import type { Metadata } from "next";
import Link from "next/link";
import { studio } from "@/content";
import Breadcrumbs from "@/components/site/Breadcrumbs";

export const metadata: Metadata = {
  title: studio.seo.thanksTitle,
  description: "Заявка получена. Мы свяжемся с вами в течение 2 часов.",
  robots: { index: false },
};

export default function ThanksPage() {
  return (
    <div className="section pt-28 md:pt-32">
      <div className="container-x">
        <Breadcrumbs items={[{ label: "Заявка отправлена" }]} />
        <div className="card mx-auto mt-10 max-w-xl p-8 text-center md:p-12">
          <p className="h-display text-6xl text-accent" aria-hidden="true">✦</p>
          <h1 className="h-display mt-4 text-5xl">Спасибо, заявка принята!</h1>
          <p className="mt-5 leading-relaxed text-muted">
            Мы получили ваше сообщение и перезвоним <strong className="text-ink">в течение 2 часов</strong> в рабочее время ({studio.contacts.hours.toLowerCase()}).
          </p>
          <p className="mt-3 leading-relaxed text-muted">Администратор согласует время бесплатной консультации. Если вы считали стоимость, врач заранее посмотрит расчёт.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/calculator" className="btn-primary">{studio.ui.cta}</Link>
            <Link href="/" className="btn-ghost">На главную</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
