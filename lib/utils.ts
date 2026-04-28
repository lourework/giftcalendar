import type { ColorToken } from "./types";

/** Calculate unlock date for a gift given its 1-based position. */
export function calculateUnlockDate(
  finalDate: Date,
  totalGifts: number,
  position: number
): Date {
  const d = new Date(finalDate);
  d.setDate(d.getDate() - (totalGifts - position));
  return d;
}

/** Generate all unlock dates for a calendar. */
export function buildUnlockDates(finalDate: Date, totalGifts: number): Date[] {
  return Array.from({ length: totalGifts }, (_, i) =>
    calculateUnlockDate(finalDate, totalGifts, i + 1)
  );
}

/** Returns true if the given unlock date is today or in the past (receiver's local time). */
export function isUnlocked(unlockDate: Date): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const unlock = new Date(unlockDate);
  unlock.setHours(0, 0, 0, 0);
  return unlock <= today;
}

/** Format a date as "Apr 20". */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(new Date(date));
}

/** Generate a short random slug (12 hex chars). */
export function generateSlug(): string {
  return crypto.randomUUID().replace(/-/g, "").slice(0, 12);
}

/** Map a ColorToken to its hex value. */
export const COLOR_HEX: Record<ColorToken, string> = {
  "strawberry-red": "#e34041",
  "light-gold": "#f2e588",
  "rose-kiss": "#eb7da8",
  "soft-linen": "#ece6d8",
  celadon: "#bee2b4",
  "amethyst-smoke": "#a88cc9",
  "amber-glow": "#ffaa3d",
  "frosted-blue": "#90e0f7",
};

/** Map a font key to its CSS font-family. */
export const FONT_FAMILY: Record<string, string> = {
  "architects-daughter": '"Architects Daughter", cursive',
  "gochi-hand": '"Gochi Hand", cursive',
  "ms-madi": '"Ms Madi", cursive',
  agbalumo: '"Agbalumo", system-ui',
  chewy: '"Chewy", system-ui',
  "special-elite": '"Special Elite", system-ui',
};
