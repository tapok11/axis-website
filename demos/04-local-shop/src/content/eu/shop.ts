import type { ShopContent } from "../types";

/**
 * Демо-кондитерская Koritsa для рынка Европы (английский, евро, Дублин).
 * Название, адрес и ассортимент вымышленные. Отзывов нет: их место займут реальные.
 */
export const shop: ShopContent = {
  brand: { name: "Koritsa", tagline: "Neighbourhood bakery", city: "Dublin" },
  seo: {
    homeTitle: "Koritsa bakery — cakes and pastries delivered in Dublin",
    homeDescription:
      "Cakes, éclairs, macarons and tea-time boxes. Fill your cart online, choose delivery or pick-up and a time that suits you. An Axis Website demo shop.",
    checkoutTitle: "Checkout — Koritsa bakery",
    checkoutDescription: "Review your cart, choose delivery or pick-up, the day and a time slot.",
    thanksTitle: "Order received — Koritsa bakery",
    privacyTitle: "Privacy policy — Koritsa bakery",
    notFoundTitle: "Page not found — Koritsa bakery",
  },
  hero: {
    eyebrow: "Neighbourhood bakery · Dublin",
    title: "Cake for tonight, no calls or back-and-forth",
    text: "Pick your treats from the catalogue, add them to the cart and tell us when to deliver. The total and delivery are calculated automatically, and we confirm your order by message.",
    facts: ["Local delivery from €5", "Free over €60", "Pick-up 9:00–21:00"],
  },
  categories: [
    { id: "all", label: "All" },
    { id: "cakes", label: "Cakes" },
    { id: "pastry", label: "Pastries" },
    { id: "sets", label: "Boxes" },
  ],
  products: [
    { id: "medovik", category: "cakes", name: "Honey cake", size: "1.2 kg", text: "Thin honey layers with sour-cream frosting.", price: 32, preorder: true, badge: "Bestseller", art: "cake", colors: ["#d89b4a", "#f6e3c4", "#8a4f1d"], alt: "Honey cake with creamy layers" },
    { id: "velvet", category: "cakes", name: "Red velvet", size: "1.5 kg", text: "Cocoa sponge with cream-cheese frosting.", price: 38, preorder: true, art: "cake", colors: ["#a3263a", "#f7efe6", "#a3263a"], alt: "Red sponge cake with white frosting" },
    { id: "pistachio", category: "cakes", name: "Pistachio & raspberry", size: "1.2 kg", text: "Pistachio mousse with raspberry confit.", price: 42, preorder: true, badge: "New", art: "cake", colors: ["#a9c27a", "#f4f1e3", "#d0436a"], alt: "Pistachio cake topped with raspberries" },
    { id: "bento", category: "cakes", name: "Bento cake with lettering", size: "450 g", text: "A small cake for two, with your own message.", price: 22, art: "bento", colors: ["#f2c6d2", "#fff7f2", "#7a3b4d"], alt: "Small pink cake in a box" },
    { id: "eclairs", category: "pastry", name: "Éclairs", size: "6 pcs", text: "Vanilla, chocolate and salted caramel.", price: 14, art: "eclair", colors: ["#c98a4b", "#5a3324", "#f3e0c0"], alt: "Six éclairs with chocolate glaze" },
    { id: "macaron", category: "pastry", name: "Macarons", size: "12 pcs", text: "Six flavours, from lavender to mango.", price: 16, art: "macaron", colors: ["#f1b7c3", "#bfd8a2", "#f3d07a"], alt: "A stack of colourful macarons" },
    { id: "cheesecake", category: "pastry", name: "New York cheesecake", size: "150 g slice", text: "Rich and creamy on a shortbread base.", price: 6, art: "slice", colors: ["#f5e2b8", "#c8914f", "#d0436a"], alt: "Slice of cheesecake with berry sauce" },
    { id: "truffle", category: "pastry", name: "Chocolate truffle cakes", size: "4 pcs", text: "Cocoa, condensed milk and walnuts.", price: 9, art: "truffle", colors: ["#6b4029", "#4a2a1d", "#f3e0c0"], alt: "Chocolate truffle cakes dusted with cocoa" },
    { id: "cupcakes", category: "sets", name: "Cupcakes", size: "6 pcs", text: "Vanilla with a berry filling.", price: 18, art: "cupcake", colors: ["#e7b77d", "#f6d5df", "#d0436a"], alt: "Cupcakes with pink frosting" },
    { id: "zephyr", category: "sets", name: "Handmade marshmallows", size: "12 pcs", text: "Apple-based, made with agar, no colourings.", price: 12, art: "zephyr", colors: ["#fbe3ea", "#fff8f2", "#f0b8c6"], alt: "Soft pink rose-shaped marshmallows" },
    { id: "teabox", category: "sets", name: "Tea-time box", size: "16 pcs", text: "Mini pastries in a gift box.", price: 28, badge: "Gift", art: "box", colors: ["#a8324f", "#f6efe6", "#e8b86a"], alt: "Gift box of mini pastries with a bow" },
  ],
  delivery: {
    fee: 5,
    freeFrom: 60,
    minOrder: 10,
    slots: ["10:00–12:00", "12:00–14:00", "14:00–16:00", "16:00–18:00", "18:00–20:00"],
    leadHours: 2,
    zones: "Dublin 2, 4 and 6",
  },
  contacts: {
    address: "Camden Street, Dublin 2 (demo address)",
    hours: "Daily 9:00–21:00",
    citySlug: "dublin",
    lat: 53.3353,
    lon: -6.2651,
  },
  faq: [
    { q: "How fast can you deliver?", a: "Pastries and boxes go out in the next free slot today if it starts more than 2 hours from now. Whole cakes are made to order and available from tomorrow." },
    { q: "How much is delivery?", a: "€5 within Dublin 2, 4 and 6, free on orders over €60. Pick-up is always free." },
    { q: "How do I pay?", a: "On delivery or pick-up: card, Apple Pay, Google Pay or cash. We only ask for prepayment on cakes with custom decoration." },
    { q: "Can you write a message on the cake?", a: "Yes, on the bento cake and whole cakes. Add your text in the order comment and we’ll confirm the details by message." },
    { q: "How do I know my order is confirmed?", a: "After checkout you see your order number, and we send a confirmation on WhatsApp. We reply within 2 hours during opening hours, usually faster." },
  ],
};
