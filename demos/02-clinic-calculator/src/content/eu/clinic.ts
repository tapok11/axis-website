import type { ClinicContent, ImageAsset } from "../types";

/**
 * Демо-стоматология для рынка Европы (английский, евро).
 * Клиника вымышленная, цены и номер регистрации демонстрационные.
 * Фото — Unsplash (бесплатная лицензия). Людей на фото не выдаём за врачей клиники.
 */
const u = (id: string) => `https://images.unsplash.com/${id}`;

const img = {
  office: { src: u("photo-1629909613654-28e377c37b09"), alt: "Bright dental surgery with a treatment chair and equipment", caption: "Treatment room", width: 1600, height: 1067 },
  waiting: { src: u("photo-1762625570087-6d98fca29531"), alt: "Waiting area with soft armchairs", caption: "Waiting area", width: 1200, height: 800 },
  implant: { src: u("photo-1771442873035-474765b40ac6"), alt: "An implant and crown held in a gloved hand", caption: "Implant with crown", width: 1200, height: 1500 },
  xray: { src: u("photo-1588776814546-1ffcf47267a5"), alt: "A dentist reviewing dental X-rays", caption: "X-ray diagnostics", width: 1200, height: 800 },
  tools: { src: u("photo-1606811856475-5e6fcdc6e509"), alt: "Dental mirror and probe on a white surface", caption: "Sterile instruments", width: 1200, height: 800 },
  model: { src: u("photo-1593022356769-11f762e25ed9"), alt: "Jaw model with an implant", caption: "Implant planning", width: 1200, height: 1500 },
  chair: { src: u("photo-1598256989800-fe5f95da9787"), alt: "Dental chair in a bright surgery", caption: "Surgical room", width: 1200, height: 1500 },
  smile: { src: u("photo-1677026010083-78ec7f1b84ed"), alt: "Close-up of even white teeth", caption: "Whitening result", width: 1200, height: 800 },
} satisfies Record<string, ImageAsset>;

export const clinic: ClinicContent = {
  vertical: "clinic",
  brand: {
    name: "EMAL Dental",
    shortName: "EMAL",
    tagline: "Complete dental care in Dublin",
    demoNote: "Axis Website demo project. The clinic is fictional, prices are for illustration only.",
    license: "Registration No. DEMO-0000 (demo)",
  },
  contacts: {
    city: "Dublin",
    citySlug: "dublin",
    address: "Baggot Street Lower, Dublin 2",
    addressNote: "Demo address",
    phone: "+353 1 000 0002",
    phoneHref: "tel:+35310000002",
    whatsapp: "", // демо: номера нет — ссылка скрыта
    telegram: "",
    instagram: "",
    hours: "Mon–Sat 9:00–20:00",
    lat: 53.3372,
    lon: -6.2468,
    howToFind: "Separate street entrance under the EMAL sign. Pay-and-display parking on the street.",
  },
  seo: {
    homeTitle: "EMAL Dental — treatment and implants in Dublin, online price estimate",
    homeDescription:
      "Implants, veneers, braces, fillings and whitening in Dublin. Estimate your price online in a minute and get a treatment plan from a dentist.",
    calcTitle: "Treatment cost calculator — EMAL Dental",
    calcDescription: "See an approximate price for implants, veneers, braces and fillings in a minute. Exact plan after a free consultation.",
    thanksTitle: "Thank you! — EMAL Dental",
    privacyTitle: "Privacy policy — EMAL Dental",
    notFoundTitle: "Page not found — EMAL Dental",
  },
  nav: [
    { label: "Services", href: "/#services" },
    { label: "Calculator", href: "/calculator" },
    { label: "Dentists", href: "/#doctors" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "/#contacts" },
  ],
  hero: {
    eyebrow: "Online price estimate",
    title: "Know your treatment price before the visit",
    subtitle:
      "Choose a treatment and the calculator shows the cost in a minute. A dentist checks the estimate and sends you a treatment plan with no hidden extras.",
    primaryCta: "Estimate the cost",
    secondaryCta: "Book a consultation",
    image: img.office,
    facts: [
      { value: "€0", label: "consultation and treatment plan" },
      { value: "up to 10 yrs", label: "guarantee on implants" },
      { value: "0%", label: "finance over 12 months" },
    ],
  },
  services: [
    { id: "implant", name: "Dental implants", text: "A complete tooth restored: implant, abutment and crown.", priceFrom: 1200, calcId: "implant" },
    { id: "veneers", name: "Veneers", text: "An even, white smile in 2–3 visits.", priceFrom: 250, calcId: "veneers" },
    { id: "ortho", name: "Braces & aligners", text: "Straighter teeth at any age.", priceFrom: 2500, calcId: "ortho" },
    { id: "therapy", name: "Fillings", text: "Pain-free, under a microscope, with a guarantee.", priceFrom: 90, calcId: "therapy" },
    { id: "whitening", name: "Teeth whitening", text: "Up to 8 shades lighter in one visit.", priceFrom: 250, calcId: "whitening" },
    { id: "hygiene", name: "Hygiene", text: "Ultrasonic scale, Air Flow and polish in 60 minutes.", priceFrom: 90, calcId: "hygiene" },
  ],
  calculator: {
    title: "Cost calculator",
    note: "This is an estimate. The dentist confirms the exact price after an exam and X-ray — the consultation is free.",
    spread: 0.1,
    installmentMonths: 12,
    roundStep: 10,
    monthlyStep: 1,
    treatments: [
      {
        id: "implant",
        name: "Dental implants",
        short: "Replace a tooth",
        unitLabel: "How many teeth to restore?",
        unitMax: 8,
        optionLabel: "Implant system",
        options: [
          { id: "korea", label: "Standard", note: "Reliable and affordable", price: 900 },
          { id: "israel", label: "Premium", note: "The balanced choice", price: 1200 },
          { id: "swiss", label: "Swiss premium", note: "Lifetime manufacturer warranty", price: 1800 },
        ],
        addons: [
          { id: "crown-zirconia", label: "Zirconia crown", note: "Looks like a natural tooth", price: 700, perUnit: true },
          { id: "crown-mk", label: "Porcelain-fused-to-metal crown", note: "Strong and budget-friendly", price: 450, perUnit: true },
          { id: "bone", label: "Bone graft", note: "If there isn’t enough bone", price: 600, perUnit: true },
          { id: "ct", label: "3D scan (CBCT)", note: "Needed for planning", price: 120 },
        ],
        duration: "3–6 months",
      },
      {
        id: "veneers",
        name: "Veneers",
        short: "Improve your smile",
        unitLabel: "How many teeth?",
        unitMax: 10,
        optionLabel: "Material",
        options: [
          { id: "composite", label: "Composite", note: "In 1 visit", price: 250 },
          { id: "emax", label: "E.max porcelain", note: "Lasts 15+ years", price: 650 },
        ],
        addons: [
          { id: "mockup", label: "Smile preview (mock-up)", note: "See the result in advance", price: 150 },
          { id: "whitening-pre", label: "Whitening before veneers", price: 300 },
        ],
        duration: "2–3 visits",
      },
      {
        id: "ortho",
        name: "Braces & aligners",
        short: "Straighten your teeth",
        unitLabel: null,
        unitMax: 1,
        optionLabel: "System",
        options: [
          { id: "metal", label: "Metal braces", note: "Fastest and most robust", price: 2500 },
          { id: "ceramic", label: "Ceramic braces", note: "Barely visible", price: 3200 },
          { id: "aligners", label: "Clear aligners", note: "Transparent trays", price: 4500 },
        ],
        addons: [
          { id: "both-jaws", label: "Both jaws", note: "Most often needed", price: 1500 },
          { id: "retainer", label: "Retainer after treatment", price: 300 },
        ],
        duration: "12–24 months",
      },
      {
        id: "therapy",
        name: "Fillings",
        short: "Treat decay",
        unitLabel: "How many teeth?",
        unitMax: 8,
        optionLabel: "How deep is the decay?",
        options: [
          { id: "simple", label: "Small", note: "Filling in 1 visit", price: 90 },
          { id: "deep", label: "Deep", note: "Close to the nerve", price: 150 },
          { id: "canal", label: "Root canal needed", note: "Under a microscope", price: 450 },
        ],
        addons: [
          { id: "anesthesia", label: "Local anaesthetic", note: "Modern and pain-free", price: 15, perUnit: true },
          { id: "photo", label: "Periapical X-ray", price: 20, perUnit: true },
        ],
        duration: "1–3 visits",
      },
      {
        id: "whitening",
        name: "Teeth whitening",
        short: "Brighten your teeth",
        unitLabel: null,
        unitMax: 1,
        optionLabel: "Method",
        options: [
          { id: "office", label: "In-clinic (ZOOM)", note: "In 1 visit", price: 400 },
          { id: "home", label: "At home with trays", note: "2–3 weeks", price: 250 },
        ],
        addons: [{ id: "hygiene-pre", label: "Hygiene before whitening", note: "Recommended", price: 90 }],
        duration: "1 visit or 2–3 weeks",
      },
      {
        id: "hygiene",
        name: "Hygiene",
        short: "Clean your teeth",
        unitLabel: null,
        unitMax: 1,
        optionLabel: "Programme",
        options: [
          { id: "basic", label: "Ultrasonic + Air Flow", price: 90 },
          { id: "full", label: "Full hygiene + fluoride", price: 120 },
        ],
        addons: [{ id: "kid", label: "Child’s hygiene (one more person)", price: 60 }],
        duration: "60 minutes",
      },
    ],
  },
  trust: [
    { title: "Registered and inspected", text: "Class B sterilisation, every step recorded in your patient file." },
    { title: "Price in writing", text: "The price from your treatment plan is fixed in your agreement. No surprise extras along the way." },
    { title: "Guarantee", text: "Up to 10 years on implants, 3 years on crowns and veneers, 1 year on fillings." },
    { title: "Pain-free", text: "Modern anaesthetics and sedation for nervous patients." },
  ],
  doctors: [
    { name: "Dr. Daniel Ryan", role: "Implant surgeon", experience: "12 years", focus: "Implants, bone grafts" },
    { name: "Dr. Sarah Walsh", role: "General dentist", experience: "8 years", focus: "Microscope dentistry, root canals" },
    { name: "Dr. Mark Byrne", role: "Orthodontist", experience: "10 years", focus: "Braces, aligners, complex bites" },
    { name: "Dr. Emma Kelly", role: "Prosthodontist", experience: "9 years", focus: "Veneers, crowns, cosmetic work" },
  ],
  steps: [
    { title: "Online estimate", text: "The calculator shows an approximate price in a minute." },
    { title: "Free consultation", text: "Exam, X-ray and an honest treatment plan with a price." },
    { title: "Agreement", text: "We fix the price and timeline. 0% finance available." },
    { title: "Treatment & guarantee", text: "Pain-free treatment and a written guarantee." },
  ],
  gallery: [img.chair, img.xray, img.implant, img.waiting, img.model, img.tools, img.smile],
  faq: [
    { q: "Why is the calculator price approximate?", a: "An exact price is only possible after an exam and X-ray. The calculator uses our price list, and the final price usually differs by no more than 10%." },
    { q: "Is the consultation really free?", a: "Yes. The exam, treatment plan and cost estimate are free. An X-ray is charged separately if needed." },
    { q: "Can I pay in instalments?", a: "Yes, 0% finance over 12 months through a partner lender, arranged at the clinic in 15 minutes." },
    { q: "Will it hurt?", a: "No. We use modern local anaesthetics, and sedation for anxious patients." },
    { q: "What guarantee do you give?", a: "Up to 10 years on implants, 3 years on crowns and veneers, 1 year on fillings. Terms are set out in your agreement." },
  ],
  leadForm: {
    title: "Book a free consultation",
    text: "Leave your number and our front desk will find a convenient time and answer your questions.",
    responsePromise: "We reply within 2 hours",
    nameLabel: "Your name",
    phoneLabel: "Phone",
    commentLabel: "What’s bothering you? (optional)",
    submit: "Book a consultation",
  },
  ui: {
    cta: "Estimate the cost",
    ctaShort: "Estimate",
    home: "Home",
    menu: "Menu",
    close: "Close",
    privacyLink: "privacy policy",
    pricesNote: "Prices are for demo purposes only and shown in euro.",
    madeBy: "Website by Axis Website",
  },
};
