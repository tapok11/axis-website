import type { Metadata } from "next";
import { market } from "@/config/markets";
import { site } from "@/content";
import Link from "next/link";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { contacts } from "@/lib/contacts";

export const metadata: Metadata = {
  title: site.seo.privacyTitle,
  description: `Как ${site.brand.name} собирает, хранит и защищает данные из формы заявки.`,
};

export default function PrivacyPage() {
  return (
    <div className="section pt-28 md:pt-32">
      <article className="container-x max-w-3xl">
        <Breadcrumbs items={[{ label: "Политика конфиденциальности" }]} />
        <h1 className="h-display mt-6 text-[30px] hyphens-auto sm:text-5xl md:text-6xl">Политика конфиденциальности</h1>
        <p className="mt-4 text-sm text-muted">Редакция от 12 декабря 2026 года</p>

        <div className="mt-10 space-y-8 leading-relaxed [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_li]:ml-5 [&_li]:list-disc [&_p]:text-muted [&_li]:text-muted">
          <section>
            <h2>1. Кто обрабатывает данные</h2>
            <p>Оператор персональных данных — веб-студия {site.brand.name}. Мы обрабатываем данные в соответствии с документом: {market.legal.privacyLawName}.</p>
          </section>
          <section>
            <h2>2. Какие данные мы собираем</h2>
            <ul>
              <li>имя;</li>
              <li>номер телефона;</li>
              <li>ниша бизнеса, если вы её выбрали;</li>
              <li>комментарий о задаче, если вы его оставили.</li>
            </ul>
          </section>
          <section>
            <h2>3. Зачем</h2>
            <p>Только чтобы связаться с вами по заявке, обсудить проект и прислать предложение. Мы не продаём и не передаём ваши данные третьим лицам для рекламы.</p>
          </section>
          <section>
            <h2>4. Как мы храним и защищаем данные</h2>
            <p>Данные передаются по защищённому соединению (HTTPS) и хранятся на защищённых серверах с ограниченным доступом. Срок хранения — не дольше, чем нужно для целей выше, но не более 3 лет с последнего обращения.</p>
          </section>
          <section>
            <h2>5. Ваши права</h2>
            <p>Вы можете в любой момент узнать, какие данные о вас хранятся, исправить их или попросить удалить, а также отозвать согласие. Запрос выполняем в течение 10 рабочих дней. Как с нами связаться, указано в разделе 7.</p>
          </section>
          <section>
            <h2>6. Согласие</h2>
            <p>Отправляя форму на сайте, вы подтверждаете согласие на обработку персональных данных на условиях этой политики. Если политика изменится, новая редакция появится на этой странице с датой обновления.</p>
          </section>
          <section>
            <h2>7. Контакты</h2>
            <p>По вопросам обработки персональных данных, а также чтобы изменить, удалить данные или отозвать согласие, свяжитесь с нами:</p>
            <ul className="mt-3">
              {contacts.whatsapp && (
                <li>WhatsApp: <a href={contacts.whatsapp.url} target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-2">{contacts.whatsapp.label}</a></li>
              )}
              {contacts.telegram && (
                <li>Telegram: <a href={contacts.telegram.url} target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-2">{contacts.telegram.label}</a></li>
              )}
              {contacts.email && (
                <li>Почта: <a href={contacts.email.url} className="text-ink underline underline-offset-2">{contacts.email.label}</a></li>
              )}
              <li>Форма на сайте: <Link href="/#contact" className="text-ink underline underline-offset-2">оставить запрос</Link> (в комментарии укажите «Персональные данные»).</li>
            </ul>
          </section>
        </div>
      </article>
    </div>
  );
}
