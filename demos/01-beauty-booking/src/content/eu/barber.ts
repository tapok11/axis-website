import type { ImageAsset, StudioContent } from "../types";

/**
 * Демо-барбершоп для рынка Европы (английский, евро).
 * Заведение вымышленное, цены демонстрационные.
 * Фото — Unsplash (бесплатная лицензия). Людей на фото не выдаём за сотрудников.
 */

const u = (id: string) => `https://images.unsplash.com/${id}`;

const img = {
  chair: {
    src: u("photo-1585747860715-2ba37e788b70"),
    alt: "Black leather barber chair against a brick wall",
    width: 1600,
    height: 1067,
  },
  interior: {
    src: u("photo-1781455793310-8427c96454c7"),
    alt: "Barbershop floor: chairs and mirrors in a row",
    caption: "Our shop",
    width: 1200,
    height: 800,
  },
  marble: {
    src: u("photo-1790009419857-51fa0a2d9354"),
    alt: "Two black chairs and marble-effect walls",
    caption: "Private area",
    width: 1200,
    height: 1500,
  },
  scissors: {
    src: u("photo-1647140655214-e4a2d914971f"),
    alt: "A barber giving a men’s haircut with scissors",
    caption: "Scissor cut",
    width: 1200,
    height: 1500,
  },
  razor: {
    src: u("photo-1599351431202-1e0f0137899a"),
    alt: "A barber sharpening the hairline with a straight razor",
    caption: "Razor line-up",
    width: 1200,
    height: 1500,
  },
  dryer: {
    src: u("photo-1605497788044-5a32c7078486"),
    alt: "Blow-drying a men’s haircut",
    caption: "Styling",
    width: 1200,
    height: 1500,
  },
  cape: {
    src: u("photo-1761839256791-6a93f89fb8b0"),
    alt: "A barber putting a black cape on a client before a cut",
    caption: "Starting the cut",
    width: 1200,
    height: 800,
  },
  tools: {
    src: u("photo-1621605815971-fbc98d665033"),
    alt: "Clippers, scissors, a comb and styling products on a slate board",
    caption: "All tools are fully sterilised",
    width: 1200,
    height: 800,
  },
  chairSilver: {
    src: u("photo-1621645582931-d1d3e6564943"),
    alt: "Black and silver barber chair",
    caption: "Classic chair",
    width: 1200,
    height: 1500,
  },
} satisfies Record<string, ImageAsset>;

export const barber: StudioContent = {
  vertical: "barber",
  brand: {
    name: "EDGE Barbershop",
    shortName: "EDGE",
    tagline: "Men’s cuts and beards in central Dublin",
    demoNote: "Axis Website demo project. The barbershop is fictional, prices are for illustration only.",
  },
  contacts: {
    city: "Dublin",
    citySlug: "dublin",
    address: "South William Street, Dublin 2",
    addressNote: "Demo address",
    phone: "+353 1 000 0001",
    phoneHref: "tel:+35310000001",
    whatsapp: "", // демо: номера нет — ссылка скрыта
    telegram: "",
    instagram: "",
    hours: "Daily 10:00–22:00",
    openHour: 10,
    closeHour: 22,
    lat: 53.3418,
    lon: -6.2628,
    howToFind: "Lower ground floor, street entrance under the black EDGE sign. On-street parking nearby.",
  },
  seo: {
    homeTitle: "EDGE Barbershop — men’s cuts and beards in Dublin, book online",
    homeDescription:
      "Cuts, fades, beard trims and hot-towel shaves in central Dublin. Choose your barber and a time — book online in a minute, no phone calls.",
    bookingTitle: "Book online — EDGE Barbershop, Dublin",
    bookingDescription: "Book a barber in a minute: service, barber, free slot. Open daily 10:00–22:00.",
    thanksTitle: "Thank you! — EDGE Barbershop",
    privacyTitle: "Privacy policy — EDGE Barbershop",
    notFoundTitle: "Page not found — EDGE Barbershop",
  },
  nav: [
    { label: "Services", href: "/#services" },
    { label: "Barbers", href: "/#masters" },
    { label: "Our work", href: "/#works" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "/#contacts" },
  ],
  hero: {
    eyebrow: "Online booking 24/7",
    title: "A sharp cut without the wait",
    subtitle:
      "Choose your barber and a time — booking takes less than a minute. Find us in central Dublin, daily 10:00–22:00.",
    primaryCta: "Book online",
    secondaryCta: "See prices",
    image: img.chair,
    facts: ["Book in 60 seconds", "Free coffee or tea", "No queues"],
  },
  categories: [
    { id: "cuts", name: "Haircuts" },
    { id: "beard", name: "Beard & shave" },
    { id: "combo", name: "Combos" },
  ],
  services: [
    { id: "cut", categoryId: "cuts", name: "Men’s haircut", description: "Consultation, cut, wash and styling", priceFrom: 30, durationMin: 60 },
    { id: "fade", categoryId: "cuts", name: "Skin fade", description: "Smooth fade from the skin, crisp shape", priceFrom: 35, durationMin: 60 },
    { id: "clipper", categoryId: "cuts", name: "Clipper cut", description: "One guard all over", priceFrom: 20, durationMin: 30 },
    { id: "kids", categoryId: "cuts", name: "Kids’ cut", description: "For boys under 12", priceFrom: 20, durationMin: 45 },
    { id: "beard", categoryId: "beard", name: "Beard trim & shape", description: "Shape, razor line-up, beard oil", priceFrom: 20, durationMin: 30 },
    { id: "shave", categoryId: "beard", name: "Hot-towel shave", description: "Hot towel and straight razor", priceFrom: 30, durationMin: 45 },
    { id: "camo", categoryId: "beard", name: "Grey blending", description: "Natural colour for hair or beard", priceFrom: 25, durationMin: 30 },
    { id: "cut-beard", categoryId: "combo", name: "Cut + beard", description: "The full look in one visit", priceFrom: 45, durationMin: 90 },
    { id: "father-son", categoryId: "combo", name: "Father + son", description: "Two cuts at the same time", priceFrom: 45, durationMin: 60 },
  ],
  howItWorks: [
    { title: "Choose a service", text: "Price and duration are shown upfront — no surprises." },
    { title: "Pick a barber and time", text: "We only show free slots for the next 14 days." },
    { title: "Come in", text: "Confirmation arrives instantly and you can add the visit to your calendar." },
  ],
  masters: [
    { id: "leo", name: "Leo", role: "Senior barber", about: "Classic cuts, scissor work, textured styles", categoryIds: ["cuts", "beard", "combo"], cover: img.scissors, workDays: [1, 2, 3, 4, 5] },
    { id: "max", name: "Max", role: "Barber", about: "Fades, crops and crisp lines", categoryIds: ["cuts", "combo"], cover: img.dryer, workDays: [2, 3, 4, 5, 6, 0] },
    { id: "sam", name: "Sam", role: "Barber & shave specialist", about: "Beards, hot-towel shaves, grey blending", categoryIds: ["beard", "cuts", "combo"], cover: img.razor, workDays: [1, 3, 5, 6, 0] },
  ],
  works: [img.scissors, img.razor, img.interior, img.dryer, img.cape, img.chairSilver, img.marble, img.tools],
  why: [
    { title: "Book 24/7", text: "No calls, no back-and-forth: pick a time and you’re in the diary." },
    { title: "Sterile", text: "Tools go through a full sterilisation cycle, blades are single-use." },
    { title: "No queues", text: "Arrive at your time — your barber is ready for you." },
    { title: "The vibe", text: "Music, coffee and a relaxed space in the city centre." },
  ],
  faq: [
    { q: "Can I reschedule or cancel my booking?", a: "Yes. Message or call us at least 2 hours before your visit and we’ll move it free of charge." },
    { q: "Do I need to pay a deposit?", a: "No, you pay after your cut." },
    { q: "What if I’m running late?", a: "Let us know. If you’re more than 15 minutes late, your barber may offer another time so the next client isn’t kept waiting." },
    { q: "How can I pay?", a: "Cash, debit and credit cards, Apple Pay and Google Pay." },
    { q: "Do you cut kids’ hair?", a: "Yes, boys from age 4. Try our Father + son combo: two cuts at the same time." },
  ],
  finalCta: {
    title: "Free slots available today",
    text: "Grab a time before it’s gone. It takes less than a minute.",
    button: "Pick a time",
  },
  leadForm: {
    title: "Still have questions?",
    text: "Leave your number and we’ll help you choose a service and a barber.",
    responsePromise: "We reply within 2 hours",
    nameLabel: "Your name",
    phoneLabel: "Phone",
    commentLabel: "Question (optional)",
    submit: "Send enquiry",
  },
  booking: {
    steps: [
      { title: "Service", description: "What we’ll do" },
      { title: "Barber", description: "Who does it" },
      { title: "Time", description: "When suits you" },
      { title: "Contact", description: "How to reach you" },
    ],
    anyMaster: "Any available barber",
    anyMasterNote: "We’ll match a barber to your chosen time",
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
