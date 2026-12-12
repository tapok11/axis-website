export type ProductArt = "cake" | "bento" | "eclair" | "macaron" | "cupcake" | "zephyr" | "box" | "slice" | "truffle";

export interface Product {
  id: string;
  category: string;
  name: string;
  /** Вес или количество в упаковке */
  size: string;
  text: string;
  price: number;
  /** Нужен предзаказ минимум за день */
  preorder?: boolean;
  badge?: string;
  art: ProductArt;
  /** Цвета иллюстрации: основа, крем, декор */
  colors: [string, string, string];
  /** Описание картинки для скринридеров */
  alt: string;
}

export interface ShopContent {
  brand: { name: string; tagline: string; city: string };
  seo: {
    homeTitle: string;
    homeDescription: string;
    checkoutTitle: string;
    checkoutDescription: string;
    thanksTitle: string;
    privacyTitle: string;
    notFoundTitle: string;
  };
  hero: { eyebrow: string; title: string; text: string; facts: string[] };
  categories: { id: string; label: string }[];
  products: Product[];
  delivery: {
    fee: number;
    freeFrom: number;
    minOrder: number;
    slots: string[];
    /** Последний час, когда ещё можно заказать «на сегодня» (за 2 часа до слота) */
    leadHours: number;
    zones: string;
  };
  contacts: { address: string; hours: string; citySlug: string; lat: number; lon: number };
  faq: { q: string; a: string }[];
}
