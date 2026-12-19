const DEFAULT_FALLBACK = "#6b4fd8";
const FALLBACK_COLOURS = [DEFAULT_FALLBACK, "#0f8a6a", "#b4236b", "#1667ad", "#a34a00"];
const ON_LIGHT = "#ffffff";
const ON_DARK = "#101418";

const hash = (text: string) => [...text].reduce((value, character) => (value * 31 + character.charCodeAt(0)) >>> 0, 7);

export const fallbackColour = (name: string): string =>
  FALLBACK_COLOURS[hash(name) % FALLBACK_COLOURS.length] ?? DEFAULT_FALLBACK;

const channel = (value: number) => (value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);

const luminance = (hex: string) => {
  const [red, green, blue] = [1, 3, 5].map((start) => channel(parseInt(hex.slice(start, start + 2), 16) / 255));
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

const contrast = (first: string, second: string) => {
  const [lighter, darker] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
};

export const readableOn = (background: string): string =>
  contrast(background, ON_LIGHT) >= contrast(background, ON_DARK) ? ON_LIGHT : ON_DARK;
