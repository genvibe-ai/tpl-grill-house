/**
 * ────────────────────────────────────────────────────────────────────
 *  SITE CONTENT: the single source of truth for this template.
 *
 *  The restaurant's name, every word, the menu and its prices, the hours,
 *  the colours and every picture live in this file. Components only read
 *  from it, so the whole site is rebranded by editing the objects below
 *  (keep the shapes; they are typed in src/types.ts).
 *
 *  Order: site → theme → images → nav → hero → fire → menu → room →
 *         privateDining → visit → footer
 * ────────────────────────────────────────────────────────────────────
 */
import type {
  Fire,
  Footer,
  Hero,
  ImageAsset,
  Menu,
  Navigation,
  PrivateDining,
  Room,
  Site,
  Theme,
  Visit,
} from "./types";

/* ── Brand ───────────────────────────────────────────────────────── */

export const site: Site = {
  name: "Halden",
  title: "Halden · Cooked over coals",
  description:
    "Halden is a charcoal kitchen on Quay Street, Harbourside. One bed of coals, no gas, and a menu that changes with the market. Tuesday to Sunday, from 6 pm.",
  legalLine: "A charcoal kitchen on Quay Street.",
  skipLink: "Skip to content",
};

/* ── Colours (applied as CSS variables at startup) ──────────────────
 * Tailwind names: bg-canvas, text-fg, bg-fg, text-muted, text-accent,
 * text-ink, text-flame; hairlines are border-line (fg at low opacity).
 */
export const theme: Theme = {
  colors: {
    canvas: "#050403", // the black of the shadows in the pictures
    fg: "#f6ecdf", // cream: headlines, text, the pill
    muted: "rgba(246, 236, 223, 0.7)", // cream at 70 percent
    accent: "#ff7a2f", // ember: the firelight, at most one detail per section
    ink: "#0a0806", // text on the cream pill
    flame: "#ffb873", // the light end of the lit headline line
  },
  // The embers drawn on canvas (hero and closing line).
  embers: {
    hot: [255, 210, 100],
    cool: [255, 120, 40],
    glow: "rgba(255, 110, 24, 0.95)",
  },
};

/* ── Pictures (all files live in public/images, WebP) ────────────── */

export const images = {
  fire: {
    src: "/images/fire.webp",
    alt: "A cook turns long skewers over a bed of glowing coals as sparks rise into the dark kitchen",
    width: 2560,
    height: 1440,
  },
  fireFront: {
    // The bright parts of fire.webp only, laid over the lower part of the headline.
    src: "/images/fire-fg.webp",
    alt: "",
    width: 2560,
    height: 1440,
  },
  coals: {
    src: "/images/coals.webp",
    alt: "Close up of the coal bed: charcoal glowing orange at its cracks under a crust of grey ash",
    width: 1200,
    height: 1600,
  },
  dish: {
    src: "/images/dish.webp",
    alt: "Lamb cutlets with blistered spring onions and a spoon of green sauce on a dark stoneware plate, the fire behind",
    width: 1200,
    height: 900,
  },
  room: {
    src: "/images/room.webp",
    alt: "The dining room at night, lit by candles and the open fire along the far wall, a few guests seen from behind",
    width: 2560,
    height: 1440,
  },
  table: {
    src: "/images/table.webp",
    alt: "A long oak table set for twelve with candles burning down its length, in a dark room with a brick wall",
    width: 1400,
    height: 1050,
  },
} satisfies Record<string, ImageAsset>;

/* ── Navigation (hrefs must match section ids) ───────────────────── */

export const nav: Navigation = {
  links: [
    { label: "Menu", href: "#menu" },
    { label: "The fire", href: "#fire" },
    { label: "Private dining", href: "#private" },
  ],
  book: { label: "Book a table", href: "#visit" },
};

/* ── First screen ────────────────────────────────────────────────── */

export const hero: Hero = {
  headline: ["Cooked", "over", "coals."],
  intro:
    "Nothing here touches a gas flame. Every plate leaves from one four-metre bed of coals, lit at noon and fed until the last table.",
  details: ["Tuesday to Sunday, from 6 pm", "14 Quay Street, Harbourside"],
  image: images.fire,
  front: images.fireFront,
  embers: 70,
};

/* ── The fire ────────────────────────────────────────────────────── */

export const fire: Fire = {
  id: "fire",
  statement: ["One fire.", "No gas.", "Nothing", "hidden."],
  paragraphs: [
    "We light the fire at noon with split oak and beech. By six it has burned down to a bed of coals the length of the kitchen, fierce at one end and gentle at the other, and every plate is cooked by moving it along that line.",
    "There are no ovens and no gas rings. Bread bakes in the ash pit, sauces keep warm on the iron at the far end, and meat rests on a wooden board beside the coals until it is ready to carve.",
    "Whole animals come from two farms and fish from one boat, so the menu follows what arrived that morning. When a dish runs out, it is gone until the next delivery.",
  ],
  image: images.coals,
  caption: { lead: "Nine in the evening.", text: "Oak and beech, burned down to coals." },
};

/* ── Tonight's menu ──────────────────────────────────────────────── */

export const menu: Menu = {
  id: "menu",
  title: "Tonight’s menu",
  datePrefix: "Printed",
  dateLocale: "en-GB",
  note: "The menu changes with the market.",
  book: { label: "Book a table for tonight", href: "#visit" },
  groups: [
    {
      title: "From the coals",
      dishes: [
        { name: "Lamb cutlets", note: "Spring onions blistered in the embers, green sauce", price: "34" },
        { name: "Half a chicken", note: "Brined overnight, lemon, garlic roasted in the ash", price: "26" },
        { name: "Turbot on the bone", note: "Cooked whole in an iron cage, brown butter", price: "48" },
        { name: "Pork chop", note: "Two fingers thick, apples from the ash pit", price: "31" },
        { name: "Aged beef rib", note: "Bone marrow, watercress, pickled shallot", price: "92 for two" },
        { name: "Leeks", note: "Burned black and peeled, hazelnuts, egg yolk", price: "16" },
      ],
    },
    {
      title: "On the side",
      dishes: [
        { name: "Ember bread", note: "Baked in the ash pit, cultured butter", price: "6" },
        { name: "Potatoes in the coals", note: "Smoked crème fraîche, chives", price: "8" },
        { name: "Bitter leaves", note: "Anchovy, lemon, toasted crumbs", price: "9" },
        { name: "Hispi cabbage", note: "Charred on the iron, capers, brown butter", price: "9" },
      ],
    },
    {
      title: "After",
      dishes: [
        { name: "Burnt honey tart", note: "Thick cream, a little salt", price: "11" },
        { name: "Pears roasted in the ash", note: "Ginger ice cream", price: "10" },
        { name: "Cheese from the board", note: "Oatcakes and quince", price: "13" },
      ],
    },
  ],
  footnote: "Prices in pounds. Tell us about allergies when you book.",
  image: images.dish,
  caption: "Lamb cutlets, spring onions from the embers, green sauce.",
};

/* ── The room ────────────────────────────────────────────────────── */

export const room: Room = {
  id: "room",
  line: "Every seat can see the fire.",
  caption: "The dining room, Friday night",
  image: images.room,
};

/* ── Private dining ──────────────────────────────────────────────── */

export const privateDining: PrivateDining = {
  id: "private",
  title: "The long table",
  description:
    "One oak table in the back room, close enough to the kitchen to feel the heat. The cooks plan a menu for the whole table from what came in that week, and carve it in front of you.",
  facts: [
    { term: "Seats", detail: "Eight to twelve, at one table" },
    { term: "Minimum", detail: "£950 for the evening, food and drink" },
    { term: "How to ask", detail: "Write to us with a date and a number of guests. We answer within a day." },
  ],
  cta: { label: "Ask about the long table", href: "mailto:private@halden.example?subject=The%20long%20table" },
  image: images.table,
};

/* ── Visit ───────────────────────────────────────────────────────── */

export const visit: Visit = {
  id: "visit",
  title: "Visit",
  hoursTitle: "Hours",
  hours: [
    { days: "Monday", time: "Closed" },
    { days: "Tuesday to Thursday", time: "6 pm to 11 pm" },
    { days: "Friday and Saturday", time: "6 pm to midnight" },
    { days: "Sunday", time: "6 pm to 10 pm" },
  ],
  hoursNote: "The kitchen takes its last order an hour before we close.",
  addressTitle: "Address",
  address: ["14 Quay Street", "Harbourside"],
  addressNote: "Five minutes on foot from Harbourside station.",
  contactTitle: "Bookings",
  phone: { label: "020 7946 0718", href: "tel:+442079460718" },
  email: { label: "tables@halden.example", href: "mailto:tables@halden.example" },
  closing: ["Come and sit", "by the fire."],
  cta: { label: "Book a table", href: "mailto:tables@halden.example?subject=A%20table" },
  embers: 56,
};

/* ── Footer ──────────────────────────────────────────────────────── */

export const footer: Footer = {
  links: nav.links,
};
