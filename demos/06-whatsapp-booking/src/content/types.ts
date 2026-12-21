/** Типы демо-данных. Сами данные и надписи — в src/content/<рынок>/wa.ts. */

export interface Category {
  id: string;
  title: string;
}

export interface Service {
  id: string;
  categoryId: string;
  title: string;
  /** Длительность в минутах */
  minutes: number;
  price: number;
}

export interface Master {
  id: string;
  name: string;
  role: string;
  /** Какие услуги делает мастер */
  services: string[];
}

export interface Step {
  title: string;
  text: string;
}

export interface Faq {
  q: string;
  a: string;
}
