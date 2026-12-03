/**
 * Shapes for everything in src/content.ts.
 * Edit content.ts, not this file, unless you are adding a brand-new field.
 */

export type Link = {
  label: string;
  /** "#menu" scrolls to a section; "mailto:", "tel:" or "https://…" leave the page. */
  href: string;
};

export type ImageAsset = {
  /** Path under /public, e.g. "/images/coals.webp" (keep images as WebP). */
  src: string;
  /** Describe what the picture shows. Use "" only for purely decorative layers. */
  alt: string;
  /** Intrinsic pixel size of the file (prevents layout shift). */
  width: number;
  height: number;
};

export type Site = {
  name: string;
  /** Browser tab title (mirror it in index.html for search engines and link previews). */
  title: string;
  /** Meta description (mirror it in index.html). */
  description: string;
  /** Shown in the footer's copyright line after the year and the name. */
  legalLine: string;
  /** The keyboard-only link at the very top of the page. */
  skipLink: string;
};

export type ThemeColors = {
  /** Page background: the black of the shadows in the pictures. */
  canvas: string;
  /** Main text and the "Book a table" pill: the cream of the headline. */
  fg: string;
  /** Secondary text: cream at about 70 percent. */
  muted: string;
  /** Ember accent. Use sparingly: the firelight and at most one detail per section. */
  accent: string;
  /** Text on the cream pill. */
  ink: string;
  /** Light end of the firelight on the headline's last line (cream fades into this). */
  flame: string;
};

/** Colours of the glowing embers drawn on canvas, as [red, green, blue]. */
export type EmberColors = {
  /** A fresh, hot ember. */
  hot: [number, number, number];
  /** An ember that is cooling (and every ember near the end of its life). */
  cool: [number, number, number];
  /** The soft glow drawn around each ember (any CSS colour). */
  glow: string;
};

export type Theme = { colors: ThemeColors; embers: EmberColors };

export type Navigation = {
  /** Section links. On a phone only the first one stays in the top bar. */
  links: Link[];
  /** The cream pill on the right. */
  book: Link;
};

export type Hero = {
  /** One word or a few per entry; each entry is one line of the headline. The last line is lit by the fire. */
  headline: string[];
  /** One sentence, bottom left. */
  intro: string;
  /** Hours and address, bottom right (one entry per line). */
  details: string[];
  /** The photograph behind everything. */
  image: ImageAsset;
  /** The bright parts of the same photograph, laid over the lower part of the headline. */
  front: ImageAsset;
  /** How many embers drift up in front of the letters. */
  embers: number;
};

export type Fire = {
  id: string;
  /** The statement in very large type; one entry per line. */
  statement: string[];
  /** Three short paragraphs on how the kitchen cooks. */
  paragraphs: string[];
  image: ImageAsset;
  /** Caption under the picture: `lead` is set in the ember colour, `text` follows it. */
  caption: { lead: string; text: string };
};

export type Dish = {
  name: string;
  /** One short line under the name. */
  note: string;
  /** As printed, e.g. "34" or "92 for two". */
  price: string;
};

export type MenuGroup = {
  title: string;
  dishes: Dish[];
};

export type Menu = {
  id: string;
  title: string;
  /** Written before today's date, e.g. "Printed" gives "Printed Wednesday 3 December". */
  datePrefix: string;
  /** BCP 47 language tag used to write today's date. */
  dateLocale: string;
  /** The small line after the date. */
  note: string;
  /** A plain text link under the date line. */
  book: Link;
  groups: MenuGroup[];
  /** Small print under the last group. */
  footnote: string;
  image: ImageAsset;
  caption: string;
};

export type Room = {
  id: string;
  /** The single line of large type over the dark part of the picture. */
  line: string;
  /** Tiny caption in the corner. */
  caption: string;
  image: ImageAsset;
};

export type Fact = { term: string; detail: string };

export type PrivateDining = {
  id: string;
  title: string;
  description: string;
  facts: Fact[];
  /** The one pill in this section. */
  cta: Link;
  image: ImageAsset;
};

export type Visit = {
  id: string;
  title: string;
  hoursTitle: string;
  /** A plain two-column list: day(s) on the left, hours on the right. */
  hours: { days: string; time: string }[];
  hoursNote: string;
  addressTitle: string;
  /** One entry per line. */
  address: string[];
  /** A short line under the address, e.g. how to get there. */
  addressNote: string;
  contactTitle: string;
  phone: Link;
  email: Link;
  /** The very large closing line; one entry per line. */
  closing: string[];
  cta: Link;
  /** How many embers rise behind the closing line. */
  embers: number;
};

export type Footer = {
  links: Link[];
};
