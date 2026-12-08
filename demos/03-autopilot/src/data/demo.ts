/**
 * ДЕМО-ДАННЫЕ панели «Axis Автопилот» для студии «ЛИНИЯ» (Демка 1).
 * Все клиенты, цифры и отзывы вымышлены и помечены в интерфейсе как демо.
 */

export type Channel = "telegram" | "whatsapp";

export interface ServiceCycle {
  id: string;
  name: string;
  /** Через сколько дней обычно пора повторить услугу */
  cycleDays: number;
}

export const services: ServiceCycle[] = [
  { id: "haircut", name: "Женская стрижка", cycleDays: 42 },
  { id: "color", name: "Окрашивание", cycleDays: 56 },
  { id: "manicure", name: "Маникюр", cycleDays: 21 },
  { id: "brows", name: "Брови", cycleDays: 28 },
  { id: "lashes", name: "Ресницы", cycleDays: 21 },
];

export interface Client {
  id: string;
  name: string;
  phoneTail: string;
  serviceId: string;
  master: string;
  daysAgo: number;
  visits: number;
  /** Последняя оценка после визита, если была */
  rating?: number;
  reminded?: boolean;
}

const raw: [string, string, string, string, number, number, number?][] = [
  ["Аружан", "12", "manicure", "Мадина", 26, 7, 5],
  ["Динара", "48", "color", "Айгерим", 61, 4, 5],
  ["Камила", "03", "haircut", "Дана", 12, 2],
  ["Мадина К.", "77", "lashes", "Алина", 24, 9, 4],
  ["Асель", "31", "brows", "Алина", 35, 3, 5],
  ["Жанна", "90", "manicure", "Мадина", 8, 12, 5],
  ["Алия", "54", "color", "Айгерим", 70, 2, 3],
  ["Екатерина", "66", "haircut", "Дана", 47, 5, 5],
  ["Томирис", "28", "manicure", "Мадина", 22, 1],
  ["Сабина", "19", "lashes", "Алина", 15, 6, 5],
  ["Айгуль", "05", "brows", "Алина", 30, 8, 4],
  ["Наталья", "83", "haircut", "Дана", 44, 3],
  ["Дана Б.", "40", "color", "Айгерим", 20, 2, 5],
  ["Гульнара", "62", "manicure", "Мадина", 33, 15, 5],
  ["Мария", "11", "haircut", "Дана", 5, 1, 5],
  ["Айжан", "97", "lashes", "Алина", 29, 4],
  ["Ксения", "36", "brows", "Алина", 9, 2, 5],
  ["Индира", "58", "color", "Айгерим", 58, 6, 4],
  ["Лаура", "24", "manicure", "Мадина", 18, 3, 2],
  ["Самал", "70", "haircut", "Дана", 52, 2, 5],
  ["Анель", "15", "brows", "Алина", 40, 1],
  ["Виктория", "44", "manicure", "Мадина", 3, 5, 5],
];

export const clients: Client[] = raw.map(([name, tail, serviceId, master, daysAgo, visits, rating], i) => ({
  id: `c${i + 1}`,
  name,
  phoneTail: tail,
  serviceId,
  master,
  daysAgo,
  visits,
  rating,
}));

export interface ReviewEvent {
  id: string;
  client: string;
  rating: number;
  minutesAgo: number;
  /** Куда ушёл клиент: на 2GIS или в личную обратную связь владельцу */
  route: "2gis" | "private" | "waiting";
  text?: string;
  /** Владелец связался с клиентом */
  resolved?: boolean;
}

export const reviewLog: ReviewEvent[] = [
  { id: "r1", client: "Виктория", rating: 5, minutesAgo: 95, route: "2gis" },
  { id: "r2", client: "Мария", rating: 5, minutesAgo: 340, route: "2gis" },
  { id: "r3", client: "Лаура", rating: 2, minutesAgo: 1260, route: "private", text: "Ждала мастера 20 минут, хотя пришла вовремя." },
  { id: "r4", client: "Ксения", rating: 5, minutesAgo: 1900, route: "2gis" },
  { id: "r5", client: "Жанна", rating: 5, minutesAgo: 2600, route: "2gis" },
  { id: "r6", client: "Сабина", rating: 5, minutesAgo: 3100, route: "2gis" },
  { id: "r7", client: "Томирис", rating: 0, minutesAgo: 600, route: "waiting" },
];

/** Повторные визиты по месяцам (демо). Первые 3 месяца — до подключения Автопилота. */
export const returnsByMonth: { month: string; value: number; autopilot: boolean }[] = [
  { month: "Июль", value: 58, autopilot: false },
  { month: "Август", value: 61, autopilot: false },
  { month: "Сентябрь", value: 55, autopilot: false },
  { month: "Октябрь", value: 79, autopilot: true },
  { month: "Ноябрь", value: 94, autopilot: true },
  { month: "Декабрь", value: 101, autopilot: true },
];

export const defaultTemplates = {
  review: "{name}, спасибо, что были у нас! Оцените, пожалуйста, визит к мастеру {master} — нажмите от 1 до 5 ⭐",
  positive: "Спасибо за высокую оценку! Будем очень благодарны за пару слов в 2GIS — это помогает другим найти нас 🙏",
  negative: "Нам очень жаль, что что-то пошло не так. Напишите, пожалуйста, что именно — руководитель лично разберётся и свяжется с вами.",
  reminder: "{name}, здравствуйте! С последней процедуры «{service}» прошло {days} дн. — самое время освежить. Записаться онлайн: {link}",
};

export const studioInfo = {
  name: "Студия ЛИНИЯ",
  gisUrl: "https://2gis.kz/almaty",
  bookingUrl: "https://linia.example/booking",
};
