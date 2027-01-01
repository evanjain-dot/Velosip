/*
  VeloSip: all text, flavours and order settings.
  Edit this file and reload the page. Anything written [LIKE THIS] shows as a marked placeholder.
*/

const ORDER = { mode: "whatsapp", number: "", message: "Hi, I'm interested in VeloSip.", url: "", label: "Contact on WhatsApp" };
/*
  mode "whatsapp": opens https://wa.me/NUMBER?text=MESSAGE  (number with country code, digits only)
  mode "website" : opens url instead (also change label)
  If the number (or url) is empty, the button links nowhere and shows CONTENT.order.comingSoon.
*/

/* Links appear in the footer only when filled in. Use full https:// addresses. */
const SOCIAL = { instagram: "", linkedin: "", x: "", youtube: "" };

const CONTENT = {
  brand: {
    name: "VeloSip",
    city: "Mumbai",
    logo: "" /* set to "assets/logo.png" once the file is in the assets folder */
  },
  ui: {
    skip: "Skip to content",
    inDevelopment: "In development",
    concept: "Concept",
    chooseFlavour: "Choose a flavour"
  },
  order: { comingSoon: "Ordering details coming soon" },
  hero: {
    kicker: "Functional sports hydration",
    line1: "Hydrate.",
    line2: "Refresh.",
    line3: "Perform.",
    see: "See the flavours"
  },
  what: {
    title: "What is VeloSip",
    body: "VeloSip is an early-stage functional sports hydration venture in Mumbai, founded by Siddhanth Eyyanithara. The first product direction is powdered electrolyte hydration in single-serve sachets, for active people. Endurance-fuelling drinks may be explored later.",
    tagline: "Bold flavours. Smart hydration. Built to perform.",
    cards: [
      { title: "Electrolyte powder", text: "The first product direction: electrolyte hydration as a powder." },
      { title: "Single-serve sachets", text: "One sachet for one serve, mixed into water." },
      { title: "Bold flavour", text: "The aim: real function with flavour that stands out." }
    ]
  },
  made: {
    title: "Made for",
    items: [
      { title: "Runners", text: "Road, trail and track." },
      { title: "Cyclists", text: "City loops and long rides." },
      { title: "Gym-goers", text: "Lifting, classes and circuits." },
      { title: "Team-sport athletes", text: "Training nights and match days." }
    ]
  },
  lab: {
    title: "Flavour lab",
    intro: "Four flavours being explored. Pick one and make a splash."
  },
  /* id picks the colour set in styles.css. art: any of cherry, lime, peach, raspberry, guava, pineapple, passion, blueraz, candy */
  flavours: [
    { id: "cherry", name: "Cherry Voltage", notes: "Black cherry and sour lime", art: ["cherry", "lime"] },
    { id: "peach", name: "Peach Popstar", notes: "White peach and raspberry", art: ["peach", "raspberry"] },
    { id: "tropical", name: "Tropical Static", notes: "Pink guava, pineapple and passionfruit", art: ["guava", "pineapple", "passion"] },
    { id: "cloud", name: "Cloud Crash", notes: "Blue raspberry and cotton candy", art: ["blueraz", "candy"] }
  ],
  how: {
    title: "How it works",
    steps: [
      { title: "Tear", text: "Tear open the sachet." },
      { title: "Pour", text: "Pour it into water." },
      { title: "Shake and sip", text: "Shake, then sip." }
    ],
    water: "[WATER AMOUNT TO BE CONFIRMED]"
  },
  where: {
    title: "Where we are",
    body: "VeloSip is in early research and prototyping. The product is not on sale yet.",
    items: [
      { title: "Flavour work" },
      { title: "Market research" },
      { title: "Supplier exploration" },
      { title: "Early prototypes" }
    ],
    quote: "[ONE LINE FROM SIDDHANTH]"
  },
  contact: {
    title: "Talk to VeloSip",
    body: "Questions or interest? Say hello."
  }
};
