import type { Metadata } from "next";
import Link from "next/link";
import { market } from "@/config/markets";
import { shop } from "@/content";
import Breadcrumbs from "@/components/shop/Breadcrumbs";

export const metadata: Metadata = {
  title: shop.seo.privacyTitle,
  description: `Какие данные кондитерская «${shop.brand.name}» получает при заказе, зачем и как их можно удалить.`,
};

export default function PrivacyPage() {
  return (
    <div className="section pt-8 md:pt-12">
      <article className="container-x max-w-3xl">
        <Breadcrumbs current="Политика конфиденциальности" />
        <h1 className="h-display mt-5 text-[32px] sm:text-5xl md:text-6xl">Политика конфиденциальности</h1>
        <p className="mt-4 text-sm text-muted">Редакция от 12 декабря 2026 года</p>
        <div className="mt-10 space-y-8 leading-relaxed [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_li]:ml-5 [&_li]:list-disc [&_li]:text-muted [&_p]:text-muted">
          <section>
            <h2>1. Кто обрабатывает данные</h2>
            <p>Кондитерская «{shop.brand.name}», {shop.contacts.address}. Основание: {market.legal.privacyLawName}.</p>
          </section>
          <section>
            <h2>2. Какие данные</h2>
            <ul>
              <li>имя и номер телефона;</li>
              <li>адрес доставки, если вы выбрали доставку;</li>
              <li>состав заказа, дата и время получения, комментарий.</li>
            </ul>
          </section>
          <section>
            <h2>3. Зачем</h2>
            <p>Чтобы подтвердить и выполнить заказ: приготовить, привезти или выдать его, связаться с вами по вопросам заказа. Данные не продаются и не передаются для сторонней рекламы. Курьеру передаются только имя, телефон и адрес.</p>
          </section>
          <section>
            <h2>4. Хранение и защита</h2>
            <p>Данные передаются по защищённому соединению (HTTPS) и хранятся с ограниченным доступом не дольше 3 лет с последнего заказа.</p>
          </section>
          <section>
            <h2>5. Ваши права</h2>
            <p>Вы можете узнать, какие данные о вас хранятся, исправить или удалить их и отозвать согласие. Для этого напишите в комментарии к любому заказу или обратитесь в кондитерскую по адресу выше. Запрос выполняем в течение 10 рабочих дней.</p>
          </section>
        </div>
        <Link href="/" className="btn-ghost mt-10">На главную</Link>
      </article>
    </div>
  );
}
