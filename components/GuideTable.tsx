import type { ReactNode } from "react";
import styles from "@/app/guider/guider.module.css";

// A small table in a guide (/guider/<slug>/): the first cell of each row is
// the row's header. Scrolls sideways on a phone.
export function GuideTable({ label, head, rows }: { label: string; head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={`${styles.tableWrap} ${styles.tableInSection}`}>
      <table className={styles.table} aria-label={label}>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              <th scope="row">{row[0]}</th>
              {row.slice(1).map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
