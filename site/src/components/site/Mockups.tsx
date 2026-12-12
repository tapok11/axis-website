/**
 * Мини-превью демок, нарисованные кодом (без скриншотов):
 * чёткие на любом экране, весят ноль килобайт и повторяют цвета и шрифты настоящих демок.
 * Чисто декоративные — для скринридеров скрыты, смысл передаёт текст рядом.
 */

function Browser({ url, children, className = "" }: { url: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-white/10 bg-[#1b1b20] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)] ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-white/5 px-3 py-2">
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full bg-white/15" />
        <span className="ml-3 truncate rounded-md bg-white/5 px-2 py-0.5 text-[9px] text-white/50">{url}</span>
      </div>
      {children}
    </div>
  );
}

export function SalonScreen() {
  return (
    <div className="relative aspect-[16/10] bg-[#1f1a17] p-[6%] text-[#f5efe8]">
      <div className="flex items-center justify-between text-[1.6cqw]">
        <span style={{ fontFamily: "Georgia, serif" }} className="text-[3cqw] tracking-tight">ЛИНИЯ</span>
        <span className="rounded-full bg-[#9c4628] px-[2.4cqw] py-[1cqw] text-white">Записаться</span>
      </div>
      <div className="mt-[7%] flex gap-[5%]">
        <div className="w-[55%]">
          <span className="inline-block rounded-full border border-white/20 px-[1.6cqw] py-[0.6cqw] text-[1.5cqw] tracking-[0.2em]">ОНЛАЙН-ЗАПИСЬ 24/7</span>
          <p style={{ fontFamily: "Georgia, serif" }} className="mt-[3cqw] text-[6.4cqw] leading-[0.95] tracking-[-0.03em]">
            Красота без звонков и ожидания
          </p>
          <span className="mt-[4cqw] inline-block rounded-full bg-[#9c4628] px-[3cqw] py-[1.4cqw] text-[1.9cqw] text-white shadow-[0_8px_24px_-8px_#9c4628]">
            Записаться онлайн →
          </span>
        </div>
        <div className="flex-1 rounded-[2cqw] bg-gradient-to-br from-[#5a3a2c] via-[#3a2820] to-[#2a201b]" />
      </div>
    </div>
  );
}

export function BarberScreen() {
  return (
    <div className="relative aspect-[16/10] bg-[#111] p-[6%] text-[#f1ece4]">
      <div className="flex items-center justify-between text-[1.6cqw]">
        <span className="text-[3.2cqw] font-bold tracking-tight" style={{ fontStretch: "condensed" }}>ГРАНЬ</span>
        <span className="rounded-full bg-[#c9a465] px-[2.4cqw] py-[1cqw] text-[#111]">Записаться</span>
      </div>
      <p className="mt-[8%] text-[8cqw] leading-[0.9] font-extrabold tracking-[-0.02em] uppercase" style={{ fontStretch: "condensed" }}>
        Чёткая стрижка
        <br />
        без ожидания
      </p>
      <div className="mt-[5cqw] flex gap-[1.5cqw] text-[1.8cqw]">
        {["10:00", "11:30", "13:00", "15:30"].map((t, i) => (
          <span key={t} className={`rounded-[1cqw] px-[2cqw] py-[1.2cqw] ${i === 1 ? "bg-[#c9a465] text-[#111]" : "border border-white/15"}`}>{t}</span>
        ))}
      </div>
    </div>
  );
}

export function ClinicScreen() {
  return (
    <div className="relative aspect-[16/10] bg-[#f4f7f8] p-[6%] text-[#0f2a33]">
      <div className="flex items-center justify-between text-[1.6cqw]">
        <span className="text-[3cqw] font-bold tracking-tight">ЭМАЛЬ</span>
        <span className="rounded-full bg-[#0b6874] px-[2.4cqw] py-[1cqw] text-white">Рассчитать</span>
      </div>
      <div className="mt-[5%] grid grid-cols-[1fr_1.1fr] gap-[4%]">
        <div>
          <p className="text-[5.4cqw] leading-[1] font-bold tracking-[-0.04em]">Узнайте цену лечения до визита</p>
          <p className="mt-[2cqw] text-[1.8cqw] text-[#4f6870]">Калькулятор посчитает за минуту</p>
        </div>
        <div className="rounded-[2cqw] bg-white p-[3cqw] shadow-[0_10px_30px_-12px_rgb(15_42_51/0.25)]">
          <p className="text-[1.6cqw] text-[#4f6870]">Имплантация · 2 зуба</p>
          <div className="mt-[1.5cqw] flex gap-[1cqw] text-[1.6cqw]">
            <span className="rounded-full bg-[#0b6874] px-[1.8cqw] py-[0.8cqw] text-white">Премиум</span>
            <span className="rounded-full bg-[#e7eff1] px-[1.8cqw] py-[0.8cqw]">Стандарт</span>
          </div>
          <p className="mt-[3cqw] text-[1.6cqw] text-[#4f6870]">Примерно</p>
          <p className="text-[4.6cqw] font-bold tracking-[-0.03em] text-[#0b6874]">640 000 ₸</p>
        </div>
      </div>
    </div>
  );
}

export function AutopilotScreen() {
  const bars = [58, 61, 55, 79, 94, 101];
  return (
    <div className="relative grid aspect-[16/10] grid-cols-[22%_1fr] bg-[#f6f6f9] text-[#17161f]">
      <div className="space-y-[1.4cqw] border-r border-black/5 bg-white p-[3cqw] text-[1.6cqw]">
        <span className="mb-[2cqw] flex size-[4.4cqw] items-center justify-center rounded-[1.2cqw] bg-[#4b3bc9] text-[2.2cqw] font-bold text-white">A</span>
        {["Обзор", "Отзывы 2GIS", "Возврат", "Настройки"].map((t, i) => (
          <span key={t} className={`block rounded-[1cqw] px-[1.4cqw] py-[1cqw] ${i === 0 ? "bg-[#17161f] text-white" : ""}`}>{t}</span>
        ))}
      </div>
      <div className="p-[3cqw]">
        <div className="grid grid-cols-3 gap-[1.5cqw]">
          <span className="rounded-[1.5cqw] bg-[#4b3bc9] p-[1.8cqw] text-white">
            <span className="block text-[1.3cqw] opacity-80">Повторные визиты</span>
            <span className="text-[3.4cqw] font-bold">+57%</span>
          </span>
          <span className="rounded-[1.5cqw] bg-white p-[1.8cqw]">
            <span className="block text-[1.3cqw] text-[#5d5b6b]">В 2GIS</span>
            <span className="text-[3.4cqw] font-bold">5</span>
          </span>
          <span className="rounded-[1.5cqw] bg-white p-[1.8cqw]">
            <span className="block text-[1.3cqw] text-[#5d5b6b]">Оценка</span>
            <span className="text-[3.4cqw] font-bold">4,5</span>
          </span>
        </div>
        <div className="mt-[2cqw] flex h-[46%] items-end gap-[2cqw] rounded-[1.5cqw] bg-white px-[3cqw] pt-[2cqw] pb-[2cqw]">
          {bars.map((v, i) => (
            <span key={i} className="flex-1 rounded-t-[0.8cqw]" style={{ height: `${(v / 101) * 100}%`, background: i < 3 ? "#c9c6dc" : "#5b4bdb" }} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function PhoneChat() {
  return (
    <div className="w-full overflow-hidden rounded-[22px] border-[5px] border-[#1b1b20] bg-[#e9e2d8] text-[11px] text-[#111] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)]">
      <div className="bg-[#0f6e5f] px-3 py-2 font-semibold text-white">Студия ЛИНИЯ · бот</div>
      <div className="space-y-1.5 p-2.5">
        <p className="max-w-[88%] rounded-xl rounded-bl-sm bg-white px-2.5 py-1.5">Камила, оцените визит к мастеру Дана ⭐</p>
        <p className="ml-auto w-fit rounded-xl rounded-br-sm bg-[#d6f5c8] px-2.5 py-1.5">⭐⭐⭐⭐⭐</p>
        <p className="max-w-[88%] rounded-xl rounded-bl-sm bg-white px-2.5 py-1.5">
          Спасибо! Оставите пару слов в 2GIS?
          <span className="mt-1.5 block rounded-lg bg-[#0f6e5f] py-1 text-center font-semibold text-white">Оставить отзыв</span>
        </p>
      </div>
    </div>
  );
}

export function ShopScreen() {
  const items = [
    { name: "Медовик", price: "14 900 ₸", from: "#e8b86a", to: "#b9772f" },
    { name: "Эклеры, 6 шт", price: "6 400 ₸", from: "#7a4a35", to: "#4a2a1d" },
    { name: "Макарон, 12 шт", price: "7 200 ₸", from: "#f1b7c3", to: "#c86c86" },
  ];
  return (
    <div className="relative aspect-[16/10] bg-[#f6efe6] p-[5%] text-[#2b1d16]">
      <div className="flex items-center justify-between text-[1.6cqw]">
        <span style={{ fontFamily: "Georgia, serif" }} className="text-[3cqw] tracking-tight">КОРИЦА</span>
        <span className="rounded-full bg-[#a8324f] px-[2.4cqw] py-[1cqw] text-white">Корзина · 3</span>
      </div>
      <div className="mt-[3.5%] flex gap-[1.2cqw] text-[1.5cqw]">
        {["Все", "Торты", "Пирожные", "Наборы"].map((t, i) => (
          <span key={t} className={`rounded-full px-[1.8cqw] py-[0.7cqw] ${i === 1 ? "bg-[#2b1d16] text-[#f6efe6]" : "border border-[#2b1d16]/15"}`}>{t}</span>
        ))}
      </div>
      <div className="mt-[3.5%] grid grid-cols-3 gap-[2cqw]">
        {items.map((it) => (
          <div key={it.name} className="rounded-[2cqw] bg-white p-[1.6cqw] shadow-[0_8px_20px_-12px_rgb(43_29_22/0.35)]">
            <div className="relative aspect-[4/3] rounded-[1.4cqw] bg-gradient-to-b from-[#fbf6ef] to-[#efe4d6]">
              <div className="absolute inset-x-[14%] bottom-[12%] h-[10%] rounded-[50%] bg-white" />
              <div className="absolute inset-x-[22%] top-[36%] bottom-[16%] rounded-b-[50%_30%]" style={{ background: it.to }} />
              <div className="absolute inset-x-[22%] top-[26%] h-[22%] rounded-[50%]" style={{ background: it.from }} />
            </div>
            <p className="mt-[1.2cqw] text-[1.6cqw] font-semibold">{it.name}</p>
            <div className="mt-[0.6cqw] flex items-center justify-between text-[1.5cqw]">
              <span>{it.price}</span>
              <span className="grid size-[3.2cqw] place-items-center rounded-full bg-[#a8324f] text-white">+</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ShopCheckout() {
  return (
    <div className="w-full rounded-[18px] border border-[#2b1d16]/10 bg-white p-[7%] text-[11px] text-[#2b1d16] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)]">
      <p className="text-[13px] font-semibold">Оформление заказа</p>
      <div className="mt-2 grid grid-cols-2 gap-1.5">
        <span className="rounded-lg bg-[#2b1d16] py-1.5 text-center text-[#f6efe6]">Доставка</span>
        <span className="rounded-lg border border-[#2b1d16]/15 py-1.5 text-center">Самовывоз</span>
      </div>
      <p className="mt-2 text-[#7a6a60]">Завтра · 12:00–14:00</p>
      <div className="mt-2 space-y-1 border-t border-[#2b1d16]/10 pt-2">
        <p className="flex justify-between"><span>Товары</span><span>28 500 ₸</span></p>
        <p className="flex justify-between"><span>Доставка</span><span className="text-[#2f7a4a]">бесплатно</span></p>
        <p className="flex justify-between text-[13px] font-semibold"><span>Итого</span><span>28 500 ₸</span></p>
      </div>
      <span className="mt-2.5 block rounded-full bg-[#a8324f] py-2 text-center font-semibold text-white">Оформить заказ</span>
    </div>
  );
}

/** Превью для карточки демки */
export function DemoMockup({ kind }: { kind: "beauty" | "clinic" | "autopilot" | "shop" }) {
  if (kind === "shop")
    return (
      <div aria-hidden="true" className="relative sm:pr-[14%]">
        <Browser url="koritsa.kz" className="[container-type:inline-size]">
          <ShopScreen />
        </Browser>
        <div className="absolute right-0 -bottom-[8%] hidden w-[36%] sm:block">
          <ShopCheckout />
        </div>
      </div>
    );
  if (kind === "beauty")
    return (
      <div aria-hidden="true" className="relative pb-[14%]">
        <Browser url="linia.kz" className="[container-type:inline-size] w-[86%]">
          <SalonScreen />
        </Browser>
        <Browser url="gran.kz" className="[container-type:inline-size] absolute right-0 bottom-0 w-[62%]">
          <BarberScreen />
        </Browser>
      </div>
    );
  if (kind === "clinic")
    return (
      <div aria-hidden="true">
        <Browser url="emal.kz/calculator" className="[container-type:inline-size]">
          <ClinicScreen />
        </Browser>
      </div>
    );
  return (
    <div aria-hidden="true" className="relative sm:pr-[16%]">
      <Browser url="autopilot.axis" className="[container-type:inline-size]">
        <AutopilotScreen />
      </Browser>
      <div className="absolute right-0 -bottom-[6%] hidden w-[34%] sm:block">
        <PhoneChat />
      </div>
    </div>
  );
}
