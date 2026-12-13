import type { ImageAsset, StudioContent } from "../types";

/**
 * Демо-студия для рынка Европы (английский, евро).
 * Заведение вымышленное, цены демонстрационные.
 * Фото — Unsplash (бесплатная лицензия). Только работы и интерьер.
 */

const u = (id: string) => `https://images.unsplash.com/${id}`;

const img = {
  interiorDark: {
    src: u("photo-1600948836101-f9ffda59d250"),
    alt: "Three chairs facing round mirrors inside the studio",
    width: 1600,
    height: 1067,
  },
  interiorSalon: {
    src: u("photo-1633681926022-84c23e8cb2d6"),
    alt: "Studio floor: black chairs, round mirrors and a brick wall",
    caption: "Our studio",
    width: 1200,
    height: 800,
  },
  hairWaves: {
    src: u("photo-1470259078422-826894b933aa"),
    alt: "Long blonde hair with soft waves after styling",
    caption: "Styling and care",
    width: 1200,
    height: 1500,
  },
  blonde: {
    src: u("photo-1605980766335-d3a41c7332a1"),
    alt: "Blonde colour on long hair, seen from behind",
    caption: "Blonde colour",
    width: 1200,
    height: 1600,
  },
  haircut: {
    src: u("photo-1634449571010-02389ed0f9b0"),
    alt: "A stylist giving a women’s haircut with scissors",
    caption: "Women’s haircut",
    width: 1200,
    height: 1500,
  },
  nailsTortoise: {
    src: u("photo-1604654894610-df63bc536371"),
    alt: "Tortoiseshell nail design with a gold ring",
    caption: "Nail art manicure",
    width: 1200,
    height: 1200,
  },
  nailsPink: {
    src: u("photo-1610992015762-45dca7fa3a85"),
    alt: "Soft pink manicure on white fabric",
    caption: "Gel manicure",
    width: 1200,
    height: 1500,
  },
  lashes: {
    src: u("photo-1589710751893-f9a6770ad71b"),
    alt: "Lash extensions applied with tweezers in the studio",
    caption: "Lash extensions",
    width: 1200,
    height: 800,
  },
  tools: {
    src: u("photo-1775500835259-d3b3f6d6e2f2"),
    alt: "Manicure tools on a white towel",
    caption: "All tools are fully sterilised",
    width: 1200,
    height: 800,
  },
} satisfies Record<string, ImageAsset>;

export const studio: StudioContent = {
  vertical: "salon",
  brand: {
    name: "LINEA Studio",
    shortName: "LINEA",
    tagline: "Beauty studio in the heart of Dublin",
    demoNote: "Axis Website demo project. The studio is fictional, prices are for illustration only.",
  },
  contacts: {
    city: "Dublin",
    citySlug: "dublin",
    address: "Grafton Street, Dublin 2",
    addressNote: "Demo address",
    phone: "+353 1 000 0000",
    phoneHref: "tel:+35310000000",
    whatsapp: "", // демо: номера нет — ссылка скрыта
    telegram: "",
    instagram: "",
    hours: "Daily 10:00–21:00",
    openHour: 10,
    closeHour: 21,
    lat: 53.3409,
    lon: -6.2602,
    howToFind: "Street entrance under the LINEA sign. Car parks within a 3-minute walk.",
  },
  seo: {
    homeTitle: "LINEA Studio — book your beauty appointment online in Dublin, 24/7",
    homeDescription:
      "Haircuts, colour, nails, brows and lashes in central Dublin. Choose a service, a specialist and a time — book online in a minute, no phone calls.",
    bookingTitle: "Book online — LINEA Studio, Dublin",
    bookingDescription:
      "Book a specialist in a minute: choose a service, a specialist and a free slot. Open daily 10:00–21:00.",
    thanksTitle: "Thank you! — LINEA Studio",
    privacyTitle: "Privacy policy — LINEA Studio",
    notFoundTitle: "Page not found — LINEA Studio",
  },
  nav: [
    { label: "Services", href: "/#services" },
    { label: "Specialists", href: "/#masters" },
    { label: "Our work", href: "/#works" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "/#contacts" },
  ],
  hero: {
    eyebrow: "Online booking 24/7",
    title: "Beauty without phone calls or waiting",
    subtitle:
      "Choose a service, a specialist and a time that suits you — booking takes less than a minute. Find us in central Dublin, daily 10:00–21:00.",
    primaryCta: "Book online",
    secondaryCta: "See services",
    image: img.interiorDark,
    facts: ["Book in 60 seconds", "See free slots instantly", "Visit reminder included"],
  },
  categories: [
    { id: "hair", name: "Hair" },
    { id: "color", name: "Colour" },
    { id: "nails", name: "Nails" },
    { id: "brows", name: "Brows & lashes" },
  ],
  services: [
    { id: "haircut-women", categoryId: "hair", name: "Women’s haircut", description: "Consultation, wash, cut and blow-dry", priceFrom: 55, durationMin: 60 },
    { id: "styling", categoryId: "hair", name: "Blow-dry & styling", description: "Curls, volume or a sleek finish", priceFrom: 40, durationMin: 45 },
    { id: "care", categoryId: "hair", name: "Restorative treatment", description: "Deep nourishment and shine", priceFrom: 60, durationMin: 60 },
    { id: "color-one", categoryId: "color", name: "Full colour", description: "Even colour from roots to ends", priceFrom: 95, durationMin: 120 },
    { id: "airtouch", categoryId: "color", name: "Airtouch", description: "Soft blends and a sun-kissed effect", priceFrom: 220, durationMin: 240 },
    { id: "toning", categoryId: "color", name: "Toner", description: "Refresh your shade and add shine", priceFrom: 65, durationMin: 90 },
    { id: "manicure", categoryId: "nails", name: "Gel manicure", description: "Hardware manicure and gel polish", priceFrom: 45, durationMin: 90 },
    { id: "pedicure", categoryId: "nails", name: "Gel pedicure", description: "Hardware pedicure and gel polish", priceFrom: 55, durationMin: 90 },
    { id: "nail-design", categoryId: "nails", name: "Nail art", description: "French, chrome or hand-painted, with any polish", priceFrom: 10, durationMin: 30 },
    { id: "brows", categoryId: "brows", name: "Brow shape & tint", description: "A shape to suit your face and long-lasting colour", priceFrom: 30, durationMin: 45 },
    { id: "brow-lamination", categoryId: "brows", name: "Brow lamination", description: "Neat, set brows for 4–6 weeks", priceFrom: 50, durationMin: 60 },
    { id: "lashes", categoryId: "brows", name: "Lash extensions", description: "Classic or 2D for a natural look", priceFrom: 70, durationMin: 120 },
  ],
  howItWorks: [
    { title: "Choose a service", text: "Price and duration are shown upfront — no surprises." },
    { title: "Pick a specialist and time", text: "We only show free slots for the next 14 days." },
    { title: "Come in", text: "Confirmation arrives instantly and you can add the visit to your calendar." },
  ],
  masters: [
    { id: "clara", name: "Clara", role: "Colourist", about: "Complex colour, blonde and Airtouch", categoryIds: ["color", "hair"], cover: img.blonde, workDays: [1, 2, 3, 4, 5] },
    { id: "nora", name: "Nora", role: "Stylist", about: "Haircuts, styling and hair care", categoryIds: ["hair"], cover: img.haircut, workDays: [2, 3, 4, 5, 6] },
    { id: "lena", name: "Lena", role: "Nail technician", about: "Manicure, pedicure and nail art", categoryIds: ["nails"], cover: img.nailsTortoise, workDays: [1, 3, 4, 5, 6, 0] },
    { id: "mia", name: "Mia", role: "Brow & lash artist", about: "Brows, lamination and lash extensions", categoryIds: ["brows"], cover: img.lashes, workDays: [1, 2, 4, 5, 6, 0] },
  ],
  works: [img.blonde, img.nailsPink, img.hairWaves, img.lashes, img.haircut, img.nailsTortoise, img.interiorSalon, img.tools],
  why: [
    { title: "Book 24/7", text: "Book at night, on the go or between meetings — no receptionist needed." },
    { title: "Sterile tools", text: "Every kit goes through a full sterilisation cycle and is opened in front of you." },
    { title: "Honest prices", text: "The “from” price and duration are visible before you book. Your specialist confirms the total before starting." },
    { title: "Easy to reach", text: "City centre, close to public transport and car parks." },
  ],
  faq: [
    { q: "Can I reschedule or cancel my booking?", a: "Yes. Message or call us at least 3 hours before your visit and we’ll move it to a time that suits you, free of charge." },
    { q: "Do I need to pay a deposit?", a: "No, you pay after your visit. For services longer than 3 hours we may ask you to confirm by message." },
    { q: "What if I’m running late?", a: "Let us know and we’ll try to keep your slot. If you’re more than 15 minutes late, your specialist may shorten the service or offer another time." },
    { q: "How can I pay?", a: "Cash, debit and credit cards, Apple Pay and Google Pay." },
    { q: "How do I find you?", a: "Street entrance under the LINEA sign, a 3-minute walk from the nearest car park. Directions in Google Maps are in the Contact section." },
  ],
  finalCta: {
    title: "Free slots available this week",
    text: "Grab a time before it’s gone. It takes less than a minute.",
    button: "Pick a time",
  },
  leadForm: {
    title: "Still have questions?",
    text: "Leave your number and we’ll help you choose a service, a specialist and a time.",
    responsePromise: "We reply within 2 hours",
    nameLabel: "Your name",
    phoneLabel: "Phone",
    commentLabel: "Question or request (optional)",
    submit: "Send enquiry",
  },
  booking: {
    steps: [
      { title: "Service", description: "What we’ll do" },
      { title: "Specialist", description: "Who does it" },
      { title: "Time", description: "When suits you" },
      { title: "Contact", description: "How to reach you" },
    ],
    anyMaster: "Any available specialist",
    anyMasterNote: "We’ll match a specialist to your chosen time",
    noSlots: "No free slots on this day — please choose another date.",
    confirmPromise: "Confirmation arrives instantly. If anything changes, we’ll contact you within 2 hours.",
    submit: "Book now",
  },
  ui: {
    bookNow: "Book online",
    book: "Book",
    home: "Home",
    back: "Back",
    next: "Next",
    menu: "Menu",
    close: "Close",
    minutesShort: "min",
    hoursShort: "h",
    privacyLink: "privacy policy",
    pricesNote: "Prices on this website are for demo purposes only and shown in euro.",
    madeBy: "Website by Axis Website",
  },
};
