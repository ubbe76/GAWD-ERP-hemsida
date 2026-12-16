import type { ReactNode } from "react";
import { withBrand } from "./Brand";
import styles from "./PageHero.module.css";

export function PageHero({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead: string; children?: ReactNode }) {
  return (
    <header className={`container ${styles.hero}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h1 className={styles.title}>{withBrand(title)}</h1>
      <p className="lead">{withBrand(lead, "first")}</p>
      {children}
    </header>
  );
}
