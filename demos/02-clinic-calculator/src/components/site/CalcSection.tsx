import Calculator from "@/components/calculator/Calculator";

export default function CalcSection() {
  return (
    <section data-hide-sticky-cta id="calculator" aria-labelledby="calc-home-title" className="section bg-surface-2">
      <div className="container-x">
        <Calculator headingId="calc-home-title" />
      </div>
    </section>
  );
}
