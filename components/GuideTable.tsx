import type { ReactNode } from "react";
import styles from "@/app/guider/guider.module.css";

// "70 000 kr" stays on one line in a narrow cell.
function unbroken(cell: ReactNode): ReactNode {
  return typeof cell === "string" ? cell.replace(/(\d) (?=\d|kr\b|%)/g, "$1\u00a0") : cell;
}

// A small table in a guide (/guider/<slug>/): the first cell of each row is
// the row's header. Scrolls sideways on a phone, except with two columns: they
// fit.
export function GuideTable({ label, head, rows }: { label: string; head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={`${styles.tableWrap} ${styles.tableInSection}`}>
      <table className={head.length === 2 ? `${styles.table} ${styles.tableTwo}` : styles.table} aria-label={label}>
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
              <th scope="row">{unbroken(row[0])}</th>
              {row.slice(1).map((cell, j) => (
                <td key={j}>{unbroken(cell)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
