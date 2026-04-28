export type ColorToken =
  | "strawberry-red"
  | "light-gold"
  | "rose-kiss"
  | "soft-linen"
  | "celadon"
  | "amethyst-smoke"
  | "amber-glow"
  | "frosted-blue";

export type FontStyle =
  | "architects-daughter"
  | "gochi-hand"
  | "ms-madi"
  | "agbalumo"
  | "chewy"
  | "special-elite";

export type StickerData = {
  id: string;
  emoji: string;
  x: number; // % of container width
  y: number; // % of container height
};

export type GiftFormData = {
  icon: string;
  message: string;
  link: string;
  couponUrl: string;
};

export type CalendarFormData = {
  // Step 1 — Setup
  giverName: string;
  giverEmail: string;
  receiverName: string;
  receiverEmail: string;
  finalDate: string; // ISO date string YYYY-MM-DD
  totalGifts: number;
  // Step 2 — Build gifts
  gifts: GiftFormData[];
  // Step 3 — Customize
  title: string;
  bgColor: ColorToken;
  fontStyle: FontStyle;
  fontColor: ColorToken;
  stickers: StickerData[];
};

export const COLOR_PALETTE: { token: ColorToken; hex: string; label: string }[] = [
  { token: "strawberry-red", hex: "#e34041", label: "Strawberry Red" },
  { token: "light-gold", hex: "#f2e588", label: "Light Gold" },
  { token: "rose-kiss", hex: "#eb7da8", label: "Rose Kiss" },
  { token: "soft-linen", hex: "#ece6d8", label: "Soft Linen" },
  { token: "celadon", hex: "#bee2b4", label: "Celadon" },
  { token: "amethyst-smoke", hex: "#a88cc9", label: "Amethyst Smoke" },
  { token: "amber-glow", hex: "#ffaa3d", label: "Amber Glow" },
  { token: "frosted-blue", hex: "#90e0f7", label: "Frosted Blue" },
];

export const FONT_OPTIONS: { key: FontStyle; label: string; family: string }[] = [
  { key: "architects-daughter", label: "Architects Daughter", family: "Architects Daughter" },
  { key: "gochi-hand", label: "Gochi Hand", family: "Gochi Hand" },
  { key: "ms-madi", label: "Ms Madi", family: "Ms Madi" },
  { key: "agbalumo", label: "Agbalumo", family: "Agbalumo" },
  { key: "chewy", label: "Chewy", family: "Chewy" },
  { key: "special-elite", label: "Special Elite", family: "Special Elite" },
];

export const ICON_OPTIONS = [
  { key: "🎬", label: "Movie" },
  { key: "🌸", label: "Flower" },
  { key: "🎟️", label: "Ticket" },
  { key: "💌", label: "Letter" },
  { key: "🎁", label: "Gift" },
  { key: "🍰", label: "Cake" },
  { key: "☕", label: "Coffee" },
  { key: "🎮", label: "Game" },
  { key: "📚", label: "Book" },
  { key: "🎵", label: "Music" },
  { key: "🛍️", label: "Shopping" },
  { key: "✈️", label: "Travel" },
  { key: "🍕", label: "Food" },
  { key: "🌙", label: "Moon" },
  { key: "⭐", label: "Star" },
  { key: "🎀", label: "Ribbon" },
  { key: "🌷", label: "Tulip" },
  { key: "🦋", label: "Butterfly" },
  { key: "🎊", label: "Party" },
  { key: "💎", label: "Diamond" },
];

export const STICKER_OPTIONS = [
  { emoji: "🎀", label: "Ribbon" },
  { emoji: "🌷", label: "Tulip" },
  { emoji: "⭐", label: "Star" },
  { emoji: "🦋", label: "Butterfly" },
  { emoji: "🌙", label: "Moon" },
  { emoji: "🎊", label: "Party" },
  { emoji: "✨", label: "Sparkle" },
  { emoji: "🌸", label: "Blossom" },
  { emoji: "💫", label: "Dizzy" },
  { emoji: "🌈", label: "Rainbow" },
];
