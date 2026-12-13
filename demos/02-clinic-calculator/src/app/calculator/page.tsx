import type { Metadata } from "next";
import { studio, t } from "@/content";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import Calculator from "@/components/calculator/Calculator";

export const metadata: Metadata = {
  title: studio.seo.calcTitle,
  description: studio.seo.calcDescription,
  openGraph: { title: studio.seo.calcTitle, description: studio.seo.calcDescription, url: "/calculator" },
};

export default function CalculatorPage() {
  return (
    <div className="section pt-28 md:pt-32">
      <div className="container-x">
        <Breadcrumbs items={[{ label: t.calc.pageCrumb }]} />
        <p className="h-display mt-6 mb-3 text-5xl md:text-7xl" aria-hidden="true">{t.calc.pageTitle}</p>
        <p className="mb-10 max-w-[56ch] text-muted">{studio.calculator.note}</p>
        <Calculator headingId="calc-page-title" />
      </div>
    </div>
  );
}
