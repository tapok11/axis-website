import type { ImageAsset, StudioContent } from "../types";

/**
 * Контент демо-студии для рынка Казахстана.
 * Заведение вымышленное, цены демонстрационные.
 * Фото — Unsplash (бесплатная лицензия). Только работы и интерьер:
 * никого из людей на фото мы не выдаём за сотрудников студии.
 */

const u = (id: string) => `https://images.unsplash.com/${id}`;

const img = {
  interiorDark: {
    src: u("photo-1600948836101-f9ffda59d250"),
    alt: "Три кресла напротив круглых зеркал в интерьере студии",
    width: 1600,
    height: 1067,
  },
  interiorSalon: {
    src: u("photo-1633681926022-84c23e8cb2d6"),
    alt: "Зал студии: чёрные кресла, круглые зеркала и кирпичная стена",
    caption: "Наш зал",
    width: 1200,
    height: 800,
  },
  hairWaves: {
    src: u("photo-1470259078422-826894b933aa"),
    alt: "Длинные светлые волосы с мягкими волнами после укладки",
    caption: "Укладка и уход",
    width: 1200,
    height: 1500,
  },
  blonde: {
    src: u("photo-1605980766335-d3a41c7332a1"),
    alt: "Светлое окрашивание на длинных волосах, вид сзади",
    caption: "Окрашивание в блонд",
    width: 1200,
    height: 1600,
  },
  haircut: {
    src: u("photo-1634449571010-02389ed0f9b0"),
    alt: "Стилист делает женскую стрижку ножницами",
    caption: "Женская стрижка",
    width: 1200,
    height: 1500,
  },
  nailsTortoise: {
    src: u("photo-1604654894610-df63bc536371"),
    alt: "Маникюр с черепаховым дизайном и золотым кольцом",
    caption: "Маникюр с дизайном",
    width: 1200,
    height: 1200,
  },
  nailsPink: {
    src: u("photo-1610992015762-45dca7fa3a85"),
    alt: "Нежно-розовый маникюр на мягкой белой ткани",
    caption: "Маникюр с покрытием",
    width: 1200,
    height: 1500,
  },
  lashes: {
    src: u("photo-1589710751893-f9a6770ad71b"),
    alt: "Наращивание ресниц пинцетом в кабинете студии",
    caption: "Наращивание ресниц",
    width: 1200,
    height: 800,
  },
  tools: {
    src: u("photo-1775500835259-d3b3f6d6e2f2"),
    alt: "Инструменты для маникюра на белом полотенце",
    caption: "Инструменты проходят стерилизацию",
    width: 1200,
    height: 800,
  },
} satisfies Record<string, ImageAsset>;

export const studio: StudioContent = {
  vertical: "salon",
  brand: {
    name: "Студия ЛИНИЯ",
    shortName: "ЛИНИЯ",
    tagline: "Студия красоты в центре Алматы",
    demoNote: "Демо-проект Axis Website. Заведение вымышленное, цены демонстрационные.",
  },
  contacts: {
    city: "Алматы",
    citySlug: "almaty",
    address: "Алматы, проспект Достык",
    addressNote: "Демонстрационный адрес",
    phone: "+7 (700) 000-00-00",
    phoneHref: "tel:+77000000000",
    whatsapp: "https://wa.me/77000000000",
    telegram: "https://t.me/",
    instagram: "https://instagram.com/",
    hours: "Ежедневно 10:00–21:00",
    openHour: 10,
    closeHour: 21,
    lat: 43.2381,
    lon: 76.9571,
    howToFind: "Вход со стороны проспекта, вывеска «ЛИНИЯ». Парковка во дворе.",
  },
  seo: {
    homeTitle: "Студия ЛИНИЯ — онлайн-запись в салон красоты в Алматы 24/7",
    homeDescription:
      "Стрижки, окрашивание, маникюр, брови и ресницы в центре Алматы. Выберите услугу, мастера и время — запись онлайн за минуту, без звонков.",
    bookingTitle: "Онлайн-запись — Студия ЛИНИЯ, Алматы",
    bookingDescription:
      "Запишитесь к мастеру за минуту: выберите услугу, мастера и свободное время. Работаем ежедневно с 10:00 до 21:00.",
    thanksTitle: "Спасибо! — Студия ЛИНИЯ",
    privacyTitle: "Политика конфиденциальности — Студия ЛИНИЯ",
    notFoundTitle: "Страница не найдена — Студия ЛИНИЯ",
  },
  nav: [
    { label: "Услуги", href: "/#services" },
    { label: "Мастера", href: "/#masters" },
    { label: "Работы", href: "/#works" },
    { label: "Вопросы", href: "/#faq" },
    { label: "Контакты", href: "/#contacts" },
  ],
  hero: {
    eyebrow: "Онлайн-запись 24/7",
    title: "Красота без звонков и ожидания",
    subtitle:
      "Выберите услугу, мастера и удобное время — запись займёт меньше минуты. Ждём вас в центре Алматы ежедневно с 10:00 до 21:00.",
    primaryCta: "Записаться онлайн",
    secondaryCta: "Смотреть услуги",
    image: img.interiorDark,
    facts: ["Запись за 60 секунд", "Свободные окна видно сразу", "Напомним о визите"],
  },
  categories: [
    { id: "hair", name: "Волосы" },
    { id: "color", name: "Окрашивание" },
    { id: "nails", name: "Ногти" },
    { id: "brows", name: "Брови и ресницы" },
  ],
  services: [
    { id: "haircut-women", categoryId: "hair", name: "Женская стрижка", description: "Консультация, мытьё, стрижка и укладка", priceFrom: 9000, durationMin: 60 },
    { id: "styling", categoryId: "hair", name: "Укладка", description: "Локоны, объём или гладкая укладка", priceFrom: 7000, durationMin: 45 },
    { id: "care", categoryId: "hair", name: "Восстанавливающий уход", description: "Глубокое питание и блеск для волос", priceFrom: 12000, durationMin: 60 },
    { id: "color-one", categoryId: "color", name: "Окрашивание в один тон", description: "Ровный цвет от корней до кончиков", priceFrom: 22000, durationMin: 120 },
    { id: "airtouch", categoryId: "color", name: "Airtouch", description: "Мягкие переходы и эффект выгоревших прядей", priceFrom: 45000, durationMin: 240 },
    { id: "toning", categoryId: "color", name: "Тонирование", description: "Освежить оттенок и добавить блеск", priceFrom: 15000, durationMin: 90 },
    { id: "manicure", categoryId: "nails", name: "Маникюр с покрытием", description: "Аппаратный маникюр и гель-лак", priceFrom: 8000, durationMin: 90 },
    { id: "pedicure", categoryId: "nails", name: "Педикюр с покрытием", description: "Аппаратный педикюр и гель-лак", priceFrom: 11000, durationMin: 90 },
    { id: "nail-design", categoryId: "nails", name: "Дизайн ногтей", description: "Френч, втирка, рисунок — к любому покрытию", priceFrom: 2000, durationMin: 30 },
    { id: "brows", categoryId: "brows", name: "Коррекция и окрашивание бровей", description: "Форма под черты лица и стойкий цвет", priceFrom: 6000, durationMin: 45 },
    { id: "brow-lamination", categoryId: "brows", name: "Ламинирование бровей", description: "Аккуратная форма на 4–6 недель", priceFrom: 9000, durationMin: 60 },
    { id: "lashes", categoryId: "brows", name: "Наращивание ресниц", description: "Классика или 2D — естественный эффект", priceFrom: 12000, durationMin: 120 },
  ],
  howItWorks: [
    { title: "Выберите услугу", text: "Цена и длительность указаны сразу — без сюрпризов." },
    { title: "Выберите мастера и время", text: "Показываем только свободные окна на 14 дней вперёд." },
    { title: "Приходите", text: "Подтверждение придёт сразу, а запись можно добавить в календарь." },
  ],
  masters: [
    {
      id: "aigerim",
      name: "Айгерим",
      role: "Колорист",
      about: "Сложные окрашивания, блонд и Airtouch",
      categoryIds: ["color", "hair"],
      cover: img.blonde,
      workDays: [1, 2, 3, 4, 5],
    },
    {
      id: "dana",
      name: "Дана",
      role: "Стилист",
      about: "Стрижки, укладки и уход за волосами",
      categoryIds: ["hair"],
      cover: img.haircut,
      workDays: [2, 3, 4, 5, 6],
    },
    {
      id: "madina",
      name: "Мадина",
      role: "Мастер ногтевого сервиса",
      about: "Маникюр, педикюр и дизайн ногтей",
      categoryIds: ["nails"],
      cover: img.nailsTortoise,
      workDays: [1, 3, 4, 5, 6, 0],
    },
    {
      id: "alina",
      name: "Алина",
      role: "Бровист и лэшмейкер",
      about: "Брови, ламинирование и наращивание ресниц",
      categoryIds: ["brows"],
      cover: img.lashes,
      workDays: [1, 2, 4, 5, 6, 0],
    },
  ],
  works: [img.blonde, img.nailsPink, img.hairWaves, img.lashes, img.haircut, img.nailsTortoise, img.interiorSalon, img.tools],
  why: [
    { title: "Запись 24/7", text: "Записывайтесь ночью, в дороге или между встречами — администратор не нужен." },
    { title: "Стерильные инструменты", text: "Каждый набор проходит полный цикл стерилизации и вскрывается при вас." },
    { title: "Честные цены", text: "Цена «от» и длительность видны до записи. Итог мастер называет до начала работы." },
    { title: "Удобно добраться", text: "Центр города, парковка во дворе, вход прямо с проспекта." },
  ],
  faq: [
    {
      q: "Можно ли перенести или отменить запись?",
      a: "Да. Напишите или позвоните нам не позже чем за 3 часа до визита — перенесём на удобное время без штрафов.",
    },
    {
      q: "Нужна ли предоплата?",
      a: "Нет, оплата после визита. Для услуг дольше 3 часов администратор может попросить подтвердить запись в мессенджере.",
    },
    {
      q: "Что если я опоздаю?",
      a: "Предупредите нас — постараемся сохранить запись. При опоздании больше 15 минут мастер может сократить услугу или предложить другое время.",
    },
    {
      q: "Какие способы оплаты есть?",
      a: "Наличные, банковские карты и переводы через Kaspi.",
    },
    {
      q: "Есть ли парковка и как вас найти?",
      a: "Есть бесплатная парковка во дворе. Вход со стороны проспекта, вывеска «ЛИНИЯ». Маршрут в 2GIS — в разделе «Контакты».",
    },
  ],
  finalCta: {
    title: "Свободные окна есть уже на этой неделе",
    text: "Выберите время, пока его не заняли. Это займёт меньше минуты.",
    button: "Выбрать время",
  },
  leadForm: {
    title: "Остались вопросы?",
    text: "Оставьте номер — подскажем по услуге, подберём мастера и время.",
    responsePromise: "Ответим в течение 2 часов",
    nameLabel: "Ваше имя",
    phoneLabel: "Телефон",
    commentLabel: "Вопрос или пожелание (необязательно)",
    submit: "Отправить заявку",
  },
  booking: {
    steps: [
      { title: "Услуга", description: "Что делаем" },
      { title: "Мастер", description: "Кто делает" },
      { title: "Время", description: "Когда удобно" },
      { title: "Контакты", description: "Как связаться" },
    ],
    anyMaster: "Любой свободный мастер",
    anyMasterNote: "Подберём мастера на выбранное время",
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
