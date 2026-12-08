const ITEMS = ["Салоны красоты", "Барбершопы", "Стоматологии", "Косметология", "Ногтевые студии", "Цветочные", "Кондитерские", "Массаж", "Брови и ресницы"];

/** Бегущая строка с нишами. Останавливается при prefers-reduced-motion. */
export default function Marquee() {
  const row = ITEMS.map((t) => (
    <span key={t} className="flex items-center gap-10 px-5">
      {t}
      <span aria-hidden="true" className="text-accent">✦</span>
    </span>
  ));
  return (
    <div className="overflow-hidden border-y border-line py-5" aria-label={`Для кого: ${ITEMS.join(", ")}`} role="region">
      <div aria-hidden="true" className="marquee flex w-max font-[family-name:var(--font-display)] text-xl font-medium tracking-[-0.02em] text-muted motion-reduce:animate-none md:text-2xl">
        {row}
        {row}
      </div>
    </div>
  );
}
