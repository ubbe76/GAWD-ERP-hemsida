import { THEME_GALLERY } from "@/content/theme-gallery";
import { loadScreenshot } from "@/lib/screenshots";
import { withBase } from "@/lib/site";
import { Screenshot } from "./Screenshot";
import styles from "./ThemeGallery.module.css";

/** One shot per built-in theme, the same view in all of them; a click opens it in full size. */
export function ThemeGallery() {
  return (
    <ul className={styles.grid}>
      {THEME_GALLERY.map((t) => {
        const image = loadScreenshot(t.shot)[0]!;
        const full = image.webp.at(-1)?.src ?? image.src;
        return (
          <li key={t.id} className={styles.item}>
            <a href={withBase(full)} className={styles.link} aria-label={`Visa temat ${t.name} i full storlek`}>
              <Screenshot shot={t.shot} sizes="(min-width: 1280px) 384px, (min-width: 641px) 50vw, 100vw" />
            </a>
            <h3 className={styles.name}>
              {t.name} <span className={styles.scheme}>{t.scheme === t.name ? "" : t.scheme}</span>
            </h3>
            <p className={styles.text}>{t.text}</p>
          </li>
        );
      })}
    </ul>
  );
}
