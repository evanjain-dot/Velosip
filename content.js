/*
  VeloSip: all text, flavours and order settings.
  Edit this file and reload the page. index.html keeps a copy of the same text for when scripts fail.
*/

const ORDER = { mode: "whatsapp", number: "919820318103", message: "Hi, I'm interested in VeloSip.", url: "", label: "Contact on WhatsApp" };
/*
  mode "whatsapp": every order button opens https://wa.me/NUMBER?text=MESSAGE  (number with country code, digits only)
  mode "website" : order buttons open url instead (also change the labels)
*/

/* Links appear in the footer only when filled in. Use full https:// addresses. */
const SOCIAL = { instagram: "", linkedin: "", x: "", youtube: "" };

const CONTENT = {
  brand: {
    name: "VeloSip",
    city: "Mumbai",
    logo: "assets/logo.png" /* the full logo in the footer; replace the file to change it */
  },
  announcement: "Functional sports hydration · Pilot stage · Mumbai",
  notice: "Not launched yet. Message us on WhatsApp about pilot orders.",
  ui: {
    skip: "Skip to content",
    menu: "Menu",
    inDevelopment: "In development",
    concept: "Concept",
    size: "500 ml",
    chooseFlavour: "Choose a flavour",
    nextFlavour: "Next flavour",
    ask: "Ask on WhatsApp",
    whatsappLong: "WhatsApp us",
    whatsappShort: "WhatsApp"
  },
  nav: { flavours: "Flavours", how: "How it works", where: "Where we are", questions: "Questions" },
  hero: {
    line1: "Hydrate.",
    line2: "Refresh.",
    line3: "Perform.",
    sentence: "Powdered electrolyte hydration in single-serve sachets.",
    see: "See the flavours"
  },
  strip: ["Electrolyte powder", "Single-serve sachets", "500 ml per sachet", "Four flavours in development", "Based in Mumbai"],
  basics: {
    label: "The basics",
    title: "One sachet. 500 ml.",
    numbers: [
      { value: "1", text: "sachet" },
      { value: "500", text: "ml of water" },
      { value: "4", text: "flavours in development" },
      { value: "3", text: "steps" }
    ]
  },
  lab: { label: "Flavour lab", title: "Four flavours. Pick yours.", note: "All four flavours are in development." },
  /*
    id picks the colour set in styles.css.
    tag: the small flavour-profile label on the card.
    fruit: file names in assets/fruits/ (without .webp). The first one is shown largest.
  */
  flavours: [
    { id: "cherry", name: "Cherry Voltage", tag: "Tart & Crisp", notes: "Black cherry + sour lime", fruit: ["black-cherry", "sour-lime"] },
    { id: "peach", name: "Peach Popstar", tag: "Sweet & Bright", notes: "White peach + raspberry", fruit: ["white-peach", "raspberry"] },
    { id: "tropical", name: "Tropical Static", tag: "Tropical Punch", notes: "Guava + pineapple + passionfruit", fruit: ["pineapple", "pink-guava", "passionfruit"] },
    { id: "cloud", name: "Cloud Crash", tag: "Candy Nostalgia", notes: "Blue raspberry + cotton candy", fruit: ["cotton-candy", "blue-raspberry"] }
  ],
  how: {
    label: "How it works",
    title: "Tear. Pour. Sip.",
    steps: [
      { text: "Tear open the sachet" },
      { text: "Pour into 500 ml (16 oz) of water" },
      { text: "Shake, then sip" }
    ]
  },
  where: {
    label: "Where we are",
    line: "Right now, VeloSip is in the early R&D and kitchen-lab trial stage in Mumbai—dialling in our four pilot flavours and sourcing food-grade ingredients before we launch.",
    stages: ["Flavour work", "Market research", "Supplier exploration", "Early prototypes"]
  },
  questions: {
    title: "Questions.",
    items: [
      { q: "What is VeloSip?", a: "VeloSip is an early-stage functional sports hydration venture in Mumbai, founded by Siddhanth Eyyanithara. The first product direction is powdered electrolyte hydration in single-serve sachets, for active people." },
      { q: "What are the flavours?", a: "Four: Cherry Voltage, Peach Popstar, Tropical Static and Cloud Crash." },
      { q: "How much water per sachet?", a: "500 ml (16 oz). Tear open the sachet, pour it into the water, shake, then sip." },
      { q: "Can I order yet?", a: "Not launched yet. Message us on WhatsApp about pilot orders." }
    ]
  },
  closing: { title: "Hydrate. Refresh. Perform." },
  footer: { explore: "Explore", about: "About", hello: "Say hello", whatsapp: "WhatsApp" }
};
