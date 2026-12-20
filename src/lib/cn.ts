import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Our own type scale from globals.css (`--text-*` in @theme).
// tailwind-merge only knows Tailwind's default sizes (text-sm, text-lg ...),
// so without this list it would read `text-h1` as a colour and drop it
// whenever a colour class like `text-fg` comes later.
const FONT_SIZES = [
  "display",
  "h1",
  "h2",
  "h3",
  "button",
  "overline",
  "price-lg",
];

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: FONT_SIZES,
    },
  },
});

// clsx: joins classes and drops falsy ones (also takes objects and arrays).
// twMerge: when two classes set the same thing (px-6 vs px-4), the later one wins.
export const cn = (...inputs: ClassValue[]): string => twMerge(clsx(inputs));
