import type { ScreenshotKey } from "./screenshots";

// The built-in colour themes of gawd|ERP, in the order of the theme picker.
// tests/theme-gallery.test.ts compares the ids with the app's tokens.css, so
// a theme added there has to be shown here too.
export interface GalleryTheme {
  id: string;
  name: string;
  scheme: "Ljust" | "Mörkt";
  text: string;
  shot: ScreenshotKey;
}

export const THEME_GALLERY: GalleryTheme[] = [
  { id: "light", name: "Ljust", scheme: "Ljust", text: "Det förvalda, med vita kort och gröna knappar.", shot: "ljust-tema" },
  { id: "fjord", name: "Fjord", scheme: "Ljust", text: "Blågrå sida och mörkblå knappar.", shot: "fjord-tema" },
  { id: "sand", name: "Sand", scheme: "Ljust", text: "Varma, dämpade färger för den som tycker att vitt är för skarpt.", shot: "sand-tema" },
  { id: "honey", name: "Honung", scheme: "Ljust", text: "Honungsgul sida med krämvita kort och kastanjebruna knappar.", shot: "honung-tema" },
  { id: "contrast", name: "Hög kontrast", scheme: "Ljust", text: "Svart text och kraftiga kanter, för starkt ljus och äldre skärmar.", shot: "hog-kontrast-tema" },
  { id: "dark", name: "Mörkt", scheme: "Mörkt", text: "Nästan svart, med gröna knappar.", shot: "morkt-tema" },
  { id: "midnight", name: "Midnatt", scheme: "Mörkt", text: "Djupt marinblått med ljusblå knappar.", shot: "midnatt-tema" },
  { id: "nord", name: "Nord", scheme: "Mörkt", text: "Mjukt gråblått, för den som tycker att Mörkt är för svart.", shot: "nord-tema" },
  { id: "walnut", name: "Valnöt", scheme: "Mörkt", text: "Varmt mörkbrunt med blå knappar.", shot: "valnot-tema" },
  { id: "tea", name: "Te", scheme: "Mörkt", text: "Mörkgrönt som teblad, med matchagröna knappar.", shot: "te-tema" },
  { id: "dracula", name: "Dracula", scheme: "Mörkt", text: "Lila och rosa.", shot: "dracula-tema" },
];
