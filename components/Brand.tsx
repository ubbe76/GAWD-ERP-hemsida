import { Fragment, type ReactNode } from "react";
import styles from "./Brand.module.css";

const NAME = "gawd|ERP";

// The name gawd|ERP set like the logo: "gawd" in Poppins Medium, a green
// divider, "ERP" smaller and lighter (the user's choice F 2026-12-16). Used
// in headings and for a page's first mention in body text; later mentions
// stay plain text, so the name never peppers a paragraph. The divider is the
// real "|" (Poppins' own bar, coloured), and all three parts are plain inline
// spans, so the text stays exactly "gawd|ERP" for copying, search engines and
// screen readers — a heading's accessible name is still "Vad är gawd|ERP?"
// (an inline-block or a visually hidden character would add spaces to it).
export function Brand() {
  return (
    <span className={styles.brand}>
      <span className={styles.name}>gawd</span>
      <span className={styles.divider}>|</span>
      <span className={styles.erp}>ERP</span>
    </span>
  );
}

// Text with "gawd|ERP" set as <Brand />: every occurrence (a heading) or only
// the first (a lead, the page's first mention in body text).
export function withBrand(text: string, only: "all" | "first" = "all"): ReactNode {
  const parts = text.split(NAME);
  if (parts.length === 1) return text;
  return parts.map((part, i) => (
    <Fragment key={i}>
      {i > 0 && (only === "all" || i === 1 ? <Brand /> : NAME)}
      {part}
    </Fragment>
  ));
}
