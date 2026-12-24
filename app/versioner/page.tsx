import type { Metadata } from "next";
import { Fragment } from "react";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { RELEASES } from "@/content/releases";
import { SITE } from "@/lib/site";
import { breadcrumbs } from "@/lib/structured-data";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Versioner och ändringslogg",
  description:
    "Vad som är nytt i varje version av gawd|ERP, vad som har ändrats och vad som kräver en åtgärd när ni uppdaterar er installation.",
};

// `code` spans in the release texts are written with backticks.
function Text({ text }: { text: string }) {
  return (
    <>
      {text.split("`").map((part, i) => (
        <Fragment key={i}>{i % 2 === 1 ? <code>{part}</code> : part}</Fragment>
      ))}
    </>
  );
}

function List({ title, items, className }: { title: string; items: string[]; className?: string }) {
  if (items.length === 0) return null;
  return (
    <div className={className}>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <Text text={item} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ReleasesPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: SITE.name, path: "/" }, { name: "Versioner" }])} />
      <PageHero
        eyebrow="Versioner"
        title="Vad är nytt i gawd|ERP"
        lead="Läs avsnittet Kräver åtgärd innan ni uppdaterar — där står det som ändrar siffror ni redan har eller som behöver göras för hand."
      />
      <div className="container pageEnd">
        <div className="prose">
          <p>Är gawd|ERP installerat med installationsskriptet uppdaterar ni med ett kommando på servern:</p>
          <pre>
            <code>sudo gawd uppdatera</code>
          </pre>
          <p>
            Det tar en säkerhetskopia, hämtar den nya versionen och startar om. På en Mac och i Proxmox LXC körs det
            utan <code>sudo</code>. Har ni en version före 0.8.53 heter kommandot <code>nav</code>: kör{" "}
            <code>sudo nav uppdatera</code> och sedan <code>sudo nav status</code>, så läggs <code>gawd</code> till.
          </p>
          <p>
            Installerat för hand, med git: kör det här i mappen där gawd|ERP ligger. Den första raden tar en
            säkerhetskopia av databasen, och varje rad körs bara om den förra gick bra.
          </p>
          <pre>
            <code>{"./scripts/backup-db.sh &&\ngit pull &&\ndocker compose build --pull &&\ndocker compose up -d"}</code>
          </pre>
          {/* The release texts stay as they were published. */}
          <p>gawd hette Nav fram till version 0.8.48, så de äldre versionerna nedan använder det gamla namnet.</p>
          {RELEASES.map((release) => (
            <section key={release.version} className={styles.release} aria-labelledby={`v-${release.version}`}>
              <h2 id={`v-${release.version}`}>
                {release.version}{" "}
                <span className={styles.date}>
                  <time dateTime={release.date}>{release.date}</time>
                </span>
              </h2>
              <p>
                <Text text={release.summary} />
              </p>
              <List title="Kräver åtgärd" items={release.breaking} className={styles.breaking} />
              <List title="Nytt" items={release.added} />
              <List title="Ändrat" items={release.changed} />
              <p className={styles.link}>
                <a href={`${SITE.repoUrl}/releases/tag/v${release.version}`}>Versionen på GitHub</a>
              </p>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
