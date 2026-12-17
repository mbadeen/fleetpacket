import styles from "./CardSkeleton.module.css";

const CardSkeleton = () => (
  <article aria-hidden="true" className={styles.article}>
    <div className={styles.header}>
      <div className={`${styles.bone} ${styles.title}`} />
      <div className={`${styles.bone} ${styles.subtitle}`} />
    </div>
    <div className={styles.body}>
      <div className={`${styles.bone} ${styles.row}`} />
      <div className={`${styles.bone} ${styles.rowShort}`} />
    </div>
    <div className={styles.footer}>
      <div className={`${styles.bone} ${styles.button}`} />
    </div>
  </article>
);

export default CardSkeleton;
