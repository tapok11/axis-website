import type { Metadata } from "next";
import { studio } from "@/content";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import BookingWizard from "@/components/booking/BookingWizard";

export const metadata: Metadata = {
  title: studio.seo.bookingTitle,
  description: studio.seo.bookingDescription,
  openGraph: { title: studio.seo.bookingTitle, description: studio.seo.bookingDescription, url: "/booking" },
};

export default function BookingPage() {
  return (
    <div className="section pt-28 md:pt-32">
      <div className="container-x">
        <Breadcrumbs items={[{ label: "Онлайн-запись" }]} />
        <h1 className="h-display mt-6 mb-10 text-5xl md:text-7xl">Онлайн-запись</h1>
        <BookingWizard />
      </div>
    </div>
  );
}
