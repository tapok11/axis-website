import Link from "next/link";
import CartButton from "@/components/cart/CartButton";
import Logo from "./Logo";

const nav = [
  { label: "Каталог", href: "/#catalog" },
  { label: "Доставка", href: "/#delivery" },
  { label: "Вопросы", href: "/#faq" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-xl">
      <div className="container-x flex h-[68px] items-center justify-between gap-4 px-5 md:px-10">
        <Logo />
        <nav aria-label="Основная навигация" className="hidden md:block">
          <ul className="flex items-center gap-7 text-[15px] font-medium">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-muted transition-colors hover:text-ink">{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <CartButton />
      </div>
    </header>
  );
}
