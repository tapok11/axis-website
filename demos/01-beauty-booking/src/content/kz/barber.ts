import type { ImageAsset, StudioContent } from "../types";

/**
 * Контент демо-барбершопа для рынка Казахстана.
 * Заведение вымышленное, цены демонстрационные.
 * Фото — Unsplash (бесплатная лицензия). Людей на фото не выдаём за сотрудников.
 */

const u = (id: string) => `https://images.unsplash.com/${id}`;

const img = {
  chair: {
    src: u("photo-1585747860715-2ba37e788b70"),
    alt: "Чёрное кожаное барбер-кресло у кирпичной стены",
    width: 1600,
    height: 1067,
  },
  interior: {
    src: u("photo-1781455793310-8427c96454c7"),
    alt: "Зал барбершопа: кресла и зеркала в ряд",
    caption: "Наш зал",
    width: 1200,
    height: 800,
  },
  marble: {
    src: u("photo-1790009419857-51fa0a2d9354"),
    alt: "Два чёрных кресла и стены под мрамор",
    caption: "VIP-зона",
    width: 1200,
    height: 1500,
  },
  scissors: {
    src: u("photo-1647140655214-e4a2d914971f"),
    alt: "Барбер делает мужскую стрижку ножницами",
    caption: "Стрижка ножницами",
    width: 1200,
    height: 1500,
  },
  razor: {
    src: u("photo-1599351431202-1e0f0137899a"),
    alt: "Барбер оформляет контур стрижки опасной бритвой",
    caption: "Контур бритвой",
    width: 1200,
    height: 1500,
  },
  dryer: {
    src: u("photo-1605497788044-5a32c7078486"),
    alt: "Укладка мужской стрижки феном",
    caption: "Укладка",
    width: 1200,
    height: 1500,
  },
  cape: {
    src: u("photo-1761839256791-6a93f89fb8b0"),
    alt: "Барбер надевает на клиента чёрную накидку перед стрижкой",
    caption: "Начало стрижки",
    width: 1200,
    height: 800,
  },
  tools: {
    src: u("photo-1621605815971-fbc98d665033"),
    alt: "Машинки, ножницы, расчёска и средства для укладки на сланцевой доске",
    caption: "Инструменты проходят стерилизацию",
    width: 1200,
    height: 800,
  },
  chairSilver: {
    src: u("photo-1621645582931-d1d3e6564943"),
    alt: "Чёрно-серебристое барбер-кресло",
    caption: "Классическое кресло",
    width: 1200,
    height: 1500,
  },
} satisfies Record<string, ImageAsset>;

export const barber: StudioContent = {
  vertical: "barber",
  brand: {
    name: "Барбершоп ГРАНЬ",
    shortName: "ГРАНЬ",
    tagline: "Мужские стрижки и борода в центре Алматы",
    demoNote: "Демо-проект Axis Website. Заведение вымышленное, цены демонстрационные.",
  },
  contacts: {
    city: "Алматы",
    citySlug: "almaty",
    address: "Алматы, улица Панфилова",
    addressNote: "Демонстрационный адрес",
    phone: "+7 (700) 000-00-01",
    phoneHref: "tel:+77000000001",
    whatsapp: "", // демо: номера нет — ссылка скрыта
    telegram: "",
    instagram: "",
    hours: "Ежедневно 10:00–22:00",
    openHour: 10,
    closeHour: 22,
    lat: 43.2565,
    lon: 76.9454,
    howToFind: "Цокольный этаж, вход с улицы под чёрной вывеской «ГРАНЬ». Парковка вдоль улицы.",
  },
  seo: {
    homeTitle: "Барбершоп ГРАНЬ — мужские стрижки и борода в Алматы, запись онлайн",
    homeDescription:
      "Стрижки, фейды, борода и королевское бритьё в центре Алматы. Выберите барбера и время — запись онлайн за минуту, без звонков.",
    bookingTitle: "Онлайн-запись — Барбершоп ГРАНЬ, Алматы",
    bookingDescription: "Запишитесь к барберу за минуту: услуга, мастер, свободное время. Ежедневно с 10:00 до 22:00.",
    thanksTitle: "Спасибо! — Барбершоп ГРАНЬ",
    privacyTitle: "Политика конфиденциальности — Барбершоп ГРАНЬ",
    notFoundTitle: "Страница не найдена — Барбершоп ГРАНЬ",
  },
  nav: [
    { label: "Услуги", href: "/#services" },
    { label: "Барберы", href: "/#masters" },
    { label: "Работы", href: "/#works" },
    { label: "Вопросы", href: "/#faq" },
    { label: "Контакты", href: "/#contacts" },
  ],
  hero: {
    eyebrow: "Онлайн-запись 24/7",
    title: "Чёткая стрижка без ожидания",
    subtitle:
      "Выберите барбера и время — запись займёт меньше минуты. Ждём вас в центре Алматы ежедневно с 10:00 до 22:00.",
    primaryCta: "Записаться онлайн",
    secondaryCta: "Цены на услуги",
    image: img.chair,
    facts: ["Запись за 60 секунд", "Кофе или чай — бесплатно", "Без очередей"],
  },
  categories: [
    { id: "cuts", name: "Стрижки" },
    { id: "beard", name: "Борода и бритьё" },
    { id: "combo", name: "Комплексы" },
  ],
  services: [
    { id: "cut", categoryId: "cuts", name: "Мужская стрижка", description: "Консультация, стрижка, мытьё головы и укладка", priceFrom: 6000, durationMin: 60 },
    { id: "fade", categoryId: "cuts", name: "Фейд", description: "Плавный переход от кожи, чёткий силуэт", priceFrom: 7000, durationMin: 60 },
    { id: "clipper", categoryId: "cuts", name: "Стрижка машинкой", description: "Одна насадка по всей голове", priceFrom: 4000, durationMin: 30 },
    { id: "kids", categoryId: "cuts", name: "Детская стрижка", description: "Для мальчиков до 12 лет", priceFrom: 4500, durationMin: 45 },
    { id: "beard", categoryId: "beard", name: "Моделирование бороды", description: "Форма, контур бритвой, масло для бороды", priceFrom: 4000, durationMin: 30 },
    { id: "shave", categoryId: "beard", name: "Королевское бритьё", description: "Горячее полотенце и опасная бритва", priceFrom: 6000, durationMin: 45 },
    { id: "camo", categoryId: "beard", name: "Камуфляж седины", description: "Естественный цвет для волос или бороды", priceFrom: 5000, durationMin: 30 },
    { id: "cut-beard", categoryId: "combo", name: "Стрижка + борода", description: "Полный образ за один визит", priceFrom: 9000, durationMin: 90 },
    { id: "father-son", categoryId: "combo", name: "Отец + сын", description: "Две стрижки в одно время", priceFrom: 9500, durationMin: 60 },
  ],
  howItWorks: [
    { title: "Выберите услугу", text: "Цена и длительность указаны сразу — без сюрпризов." },
    { title: "Выберите барбера и время", text: "Показываем только свободные окна на 14 дней вперёд." },
    { title: "Приходите", text: "Подтверждение придёт сразу, запись можно добавить в календарь." },
  ],
  masters: [
    {
      id: "arman",
      name: "Арман",
      role: "Старший барбер",
      about: "Классика, ножницы, сложные текстуры",
      categoryIds: ["cuts", "beard", "combo"],
      cover: img.scissors,
      workDays: [1, 2, 3, 4, 5],
    },
    {
      id: "timur",
      name: "Тимур",
      role: "Барбер",
      about: "Фейды, кроп и чёткие контуры",
      categoryIds: ["cuts", "combo"],
      cover: img.dryer,
      workDays: [2, 3, 4, 5, 6, 0],
    },
    {
      id: "daniyar",
      name: "Данияр",
      role: "Барбер-шейвер",
      about: "Борода, королевское бритьё, камуфляж седины",
      categoryIds: ["beard", "cuts", "combo"],
      cover: img.razor,
      workDays: [1, 3, 5, 6, 0],
    },
  ],
  works: [img.scissors, img.razor, img.interior, img.dryer, img.cape, img.chairSilver, img.marble, img.tools],
  why: [
    { title: "Запись 24/7", text: "Без звонков и переписки: выбрали время — и вы в расписании." },
    { title: "Стерильно", text: "Инструменты проходят полный цикл стерилизации, одноразовые лезвия." },
    { title: "Без очередей", text: "Приходите к своему времени — барбер уже ждёт." },
    { title: "Атмосфера", text: "Музыка, кофе и спокойный зал в центре города." },
  ],
  faq: [
    { q: "Можно ли перенести или отменить запись?", a: "Да. Напишите или позвоните не позже чем за 2 часа до визита — перенесём без штрафов." },
    { q: "Нужна ли предоплата?", a: "Нет, оплата после стрижки." },
    { q: "Что если я опоздаю?", a: "Предупредите нас. При опоздании больше 15 минут барбер может предложить другое время, чтобы не задерживать следующего клиента." },
    { q: "Какие способы оплаты есть?", a: "Наличные, банковские карты и переводы через Kaspi." },
    { q: "Стрижёте ли детей?", a: "Да, мальчиков от 4 лет. Есть комплекс «Отец + сын» — две стрижки в одно время." },
  ],
  finalCta: {
    title: "Свободные окна есть уже сегодня",
    text: "Выберите время, пока его не заняли. Это займёт меньше минуты.",
    button: "Выбрать время",
  },
  leadForm: {
    title: "Остались вопросы?",
    text: "Оставьте номер — подскажем по услуге и подберём барбера.",
    responsePromise: "Ответим в течение 2 часов",
    nameLabel: "Ваше имя",
    phoneLabel: "Телефон",
    commentLabel: "Вопрос (необязательно)",
    submit: "Отправить заявку",
  },
  booking: {
    steps: [
      { title: "Услуга", description: "Что делаем" },
      { title: "Барбер", description: "Кто делает" },
      { title: "Время", description: "Когда удобно" },
      { title: "Контакты", description: "Как связаться" },
    ],
    anyMaster: "Любой свободный барбер",
    anyMasterNote: "Подберём барбера на выбранное время",
    noSlots: "В этот день свободных окон нет — выберите другую дату.",
    confirmPromise: "Подтверждение придёт сразу. Если что-то изменится, администратор свяжется с вами в течение 2 часов.",
    submit: "Записаться",
  },
  ui: {
    bookNow: "Записаться онлайн",
    book: "Записаться",
    home: "Главная",
    back: "Назад",
    next: "Далее",
    menu: "Меню",
    close: "Закрыть",
    minutesShort: "мин",
    hoursShort: "ч",
    privacyLink: "политикой конфиденциальности",
    pricesNote: "Цены на сайте демонстрационные и указаны в тенге.",
    madeBy: "Сайт сделан в Axis Website",
  },
};
