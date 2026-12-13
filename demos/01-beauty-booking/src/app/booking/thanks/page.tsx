import type { Metadata } from "next";
import { studio, t } from "@/content";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import BookingThanks from "@/components/booking/BookingThanks";

export const metadata: Metadata = {
  title: `${t.bookingThanks.metaTitle} — ${studio.brand.name}`,
  description: t.bookingThanks.metaDescription,
  robots: { index: false },
};

export default function BookingThanksPage() {
  return (
    <div className="section pt-28 md:pt-32">
      <div className="container-x">
        <Breadcrumbs items={[{ label: t.booking.pageTitle, href: "/booking" }, { label: t.booking.done }]} />
        <div className="mt-10">
          <BookingThanks />
        </div>
      </div>
    </div>
  );
}
