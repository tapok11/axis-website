import type { Metadata } from "next";
import Link from "next/link";
import { market } from "@/config/markets";

export const metadata: Metadata = {
  title: "Конфиденциальность — Axis Автопилот",
  description: "Какие данные клиентов обрабатывает Автопилот, зачем, где они хранятся и как клиент может отказаться от сообщений.",
};

export default function PrivacyPage() {
  return (
    <main id="main" className="px-5 py-12 md:py-20">
      <article className="mx-auto max-w-3xl">
        <nav aria-label="Хлебные крошки" className="text-sm text-muted">
          <ol className="flex gap-2">
            <li><Link href="/" className="underline-offset-4 hover:underline">Панель</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">Конфиденциальность</li>
          </ol>
        </nav>
        <h1 className="mt-6 text-4xl font-bold tracking-[-0.04em] md:text-5xl">Конфиденциальность</h1>
        <p className="mt-4 text-sm text-muted">Базовый шаблон для демо-проекта. Перед запуском текст нужно проверить с юристом.</p>
        <div className="mt-10 space-y-8 leading-relaxed [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_li]:ml-5 [&_li]:list-disc [&_li]:text-muted [&_p]:text-muted">
          <section>
            <h2>1. Кто обрабатывает данные</h2>
            <p>Оператор данных — заведение, которое подключило Автопилот. Axis Website обрабатывает данные по его поручению. Основание: {market.legal.privacyLawName}.</p>
          </section>
          <section>
            <h2>2. Какие данные</h2>
            <ul>
              <li>имя и номер телефона клиента;</li>
              <li>услуга, мастер и дата визита;</li>
              <li>оценка визита и текст обратной связи, если клиент его написал.</li>
            </ul>
          </section>
          <section>
            <h2>3. Зачем</h2>
            <p>Чтобы спросить оценку после визита, передать жалобу руководителю и напомнить о повторной записи. Данные не продаются и не используются для сторонней рекламы.</p>
          </section>
          <section>
            <h2>4. Отказ от сообщений</h2>
            <p>Клиент может ответить «стоп» в мессенджере, и Автопилот больше не будет ему писать. Сообщения отправляются не чаще одного раза за визит и одного напоминания за цикл услуги.</p>
          </section>
          <section>
            <h2>5. Хранение и защита</h2>
            <p>Данные передаются по HTTPS и хранятся в базе с ограниченным доступом (у каждого заведения доступ только к своим клиентам). Срок хранения не больше 3 лет с последнего визита.</p>
          </section>
        </div>
      </article>
    </main>
  );
}
