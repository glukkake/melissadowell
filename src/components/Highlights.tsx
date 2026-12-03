import { Fragment } from "react";
import styles from "./Highlights.module.css";

export type Highlight = {
  /** Short bold label for the box, e.g. "Design system". */
  title: string;
  /** One or two sentences. Wrap key outcomes/numbers in **…** to bold them. */
  body: string;
};

/**
 * Renders **bold** spans inside a trusted, owner-authored string without any
 * HTML injection — splits on the emphasis markers and wraps the odd segments.
 */
function withEmphasis(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((seg, i) =>
    i % 2 === 1 ? (
      <strong key={i}>{seg}</strong>
    ) : (
      <Fragment key={i}>{seg}</Fragment>
    )
  );
}

/**
 * At-a-glance summary for a case study: a titled panel of 2–4 outcome boxes.
 * Driven by the case study's `highlights` frontmatter; renders nothing when
 * there are no items. Pure Server Component (static markup, no interactivity).
 */
export function Highlights({
  title = "Highlights",
  items,
}: {
  title?: string;
  items: Highlight[];
}) {
  if (!items?.length) return null;
  return (
    <section className={styles.section} aria-labelledby="highlights-heading">
      <h2 id="highlights-heading" className={styles.heading}>
        <svg
          className={styles.icon}
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.8.8 1.3 1.5 1.5 2.5" />
          <path d="M9 18h6" />
          <path d="M10 22h4" />
        </svg>
        {title}
      </h2>
      <ul className={styles.grid} role="list">
        {items.map((item, i) => (
          <li key={i} className={styles.card}>
            <h3 className={styles.cardTitle}>{item.title}</h3>
            <p className={styles.cardBody}>{withEmphasis(item.body)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
