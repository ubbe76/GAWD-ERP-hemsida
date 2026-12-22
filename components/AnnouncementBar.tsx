import Link from "next/link";
import { RELEASES } from "@/content/releases";
import { SITE } from "@/lib/site";
import styles from "./AnnouncementBar.module.css";

// Early-version notice under the header on the start page. The version is the
// newest entry in content/releases.ts, so a release only needs that entry.
// Reword when a company runs Nav|ERP in daily operation.
export function AnnouncementBar() {
  const latest = RELEASES[0]!;
  return (
    <section className={styles.bar} aria-label="Tidig version">
      <p className={`container ${styles.inner}`}>
        <span className={styles.badge}>Tidig version</span>
        <span>
          gawd|ERP {latest.version} finns som öppen källkod <a href={SITE.repoUrl}>på GitHub</a> —{" "}
          <Link href="/versioner/">se vad som är nytt</Link>. En tidig version:
          kör den parallellt med ert nuvarande system innan ni litar på den.
        </span>
      </p>
    </section>
  );
}
