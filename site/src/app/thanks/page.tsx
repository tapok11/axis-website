import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content";
import Breadcrumbs from "@/components/site/Breadcrumbs";

export const metadata: Metadata = {
  title: site.seo.thanksTitle,
  description: "Заявка получена. Напишем вам в WhatsApp в течение 2 часов в рабочее время.",
  robots: { index: false },
};

export default function ThanksPage() {
  return (
    <div className="section pt-28 md:pt-32">
      <div className="container-x">
        <Breadcrumbs items={[{ label: "Заявка отправлена" }]} />
        <div className="mx-auto mt-10 max-w-xl rounded-3xl border border-line bg-surface p-8 text-center md:p-12">
          <p className="mx-auto grid size-16 place-items-center rounded-full bg-accent text-3xl text-accent-ink" aria-hidden="true">✓</p>
          <h1 className="h-display mt-6 text-3xl md:text-4xl">Спасибо, заявка у нас</h1>
          <p className="mt-5 leading-relaxed text-muted">
            Напишем вам в WhatsApp <strong className="text-ink">в течение 2 часов</strong> в рабочее время, зададим пару вопросов и покажем демо под вашу нишу.
          </p>
          <p className="mt-3 leading-relaxed text-muted">А пока можно потрогать демки: записаться в салон, посчитать лечение или поставить оценку боту.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/#demos" className="btn-primary">{site.ui.demosCta}</Link>
            <Link href="/" className="btn-ghost">На главную</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
