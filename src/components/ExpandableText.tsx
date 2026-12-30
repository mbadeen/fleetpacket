"use client";

import { useState } from "react";
import styles from "./ExpandableText.module.css";

type ExpandableTextProps = Readonly<{
  label: string;
  text: string | null;
  maxLength?: number;
}>;

const ExpandableText = ({
  label,
  text,
  maxLength = 42,
}: ExpandableTextProps) => {
  const [expanded, setExpanded] = useState(false);
  const isLong = Boolean(text && text.length > maxLength);

  if (!text || !isLong) {
    return (
      <div className={styles.container}>
        <div className={styles.headerRow}>
          <dt className={styles.dt}>{label}</dt>
        </div>
        <dd className={styles.singleLine} title={text ?? undefined}>
          {text || "—"}
        </dd>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.headerRow}>
        <dt className={styles.dt}>{label}</dt>
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className={styles.toggle}
          aria-expanded={expanded}
        >
          {expanded ? "Less" : "More"}
        </button>
      </div>

      <dd className={styles.dd} title={text}>
        <span
          aria-hidden={expanded}
          className={`${styles.collapsedPreview} ${expanded ? styles.collapsedHidden : ""}`.trim()}
        >
          {`${text.slice(0, maxLength).trimEnd()}...`}
        </span>
        <div
          className={`${styles.accordion} ${expanded ? styles.accordionOpen : ""}`.trim()}
        >
          <div className={styles.accordionInner}>
            <p className={styles.fullText}>{text}</p>
          </div>
        </div>
      </dd>
    </div>
  );
};

export default ExpandableText;
