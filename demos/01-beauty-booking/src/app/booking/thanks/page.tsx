import type { Metadata } from "next";
import { studio } from "@/content";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import BookingThanks from "@/components/booking/BookingThanks";

export const metadata: Metadata = {
  title: `Вы записаны — ${studio.brand.name}`,
  description: "Запись подтверждена. Добавьте визит в календарь — мы будем ждать вас.",
  robots: { index: false },
};

export default function BookingThanksPage() {
  return (
    <div className="section pt-28 md:pt-32">
      <div className="container-x">
        <Breadcrumbs items={[{ label: "Онлайн-запись", href: "/booking" }, { label: "Готово" }]} />
        <div className="mt-10">
          <BookingThanks />
        </div>
      </div>
    </div>
  );
}
