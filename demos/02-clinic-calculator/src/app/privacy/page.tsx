import type { Metadata } from "next";
import { market } from "@/config/markets";
import { studio } from "@/content";
import Breadcrumbs from "@/components/site/Breadcrumbs";

export const metadata: Metadata = {
  title: studio.seo.privacyTitle,
  description: `Как ${studio.brand.name} собирает, хранит и защищает персональные данные клиентов.`,
};

export default function PrivacyPage() {
  const { brand, contacts } = studio;
  return (
    <div className="section pt-28 md:pt-32">
      <article className="container-x max-w-3xl">
        <Breadcrumbs items={[{ label: "Политика конфиденциальности" }]} />
        <h1 className="h-display mt-6 text-5xl md:text-6xl">Политика конфиденциальности</h1>
        <p className="mt-4 text-sm text-muted">Базовый шаблон для демо-проекта. Перед запуском реального сайта текст нужно проверить с юристом.</p>

        <div className="mt-10 space-y-8 leading-relaxed [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_li]:ml-5 [&_li]:list-disc [&_p]:text-muted [&_li]:text-muted">
          <section>
            <h2>1. Кто обрабатывает данные</h2>
            <p>Оператор персональных данных — {brand.name} ({contacts.address}). Мы обрабатываем данные в соответствии с документом: {market.legal.privacyLawName}.</p>
          </section>
          <section>
            <h2>2. Какие данные мы собираем</h2>
            <ul>
              <li>имя;</li>
              <li>номер телефона;</li>
              <li>выбранные услуга, мастер, дата и время визита;</li>
              <li>комментарий, если вы его оставили.</li>
            </ul>
          </section>
          <section>
            <h2>3. Зачем</h2>
            <p>Только чтобы записать вас на услугу, подтвердить или изменить запись и ответить на ваш вопрос. Мы не продаём и не передаём ваши данные третьим лицам для рекламы.</p>
          </section>
          <section>
            <h2>4. Как мы храним и защищаем данные</h2>
            <p>Данные передаются по защищённому соединению (HTTPS) и хранятся на защищённых серверах с ограниченным доступом. Срок хранения — не дольше, чем нужно для целей выше, но не более 3 лет с последнего визита.</p>
          </section>
          <section>
            <h2>5. Ваши права</h2>
            <p>Вы можете в любой момент узнать, какие данные о вас хранятся, исправить их или попросить удалить, а также отозвать согласие. Для этого позвоните по номеру {contacts.phone} или напишите нам в мессенджер.</p>
          </section>
          <section>
            <h2>6. Согласие</h2>
            <p>Отправляя форму на сайте, вы подтверждаете согласие на обработку персональных данных на условиях этой политики.</p>
          </section>
        </div>
      </article>
    </div>
  );
}
