import styles from "./AssetGridSkeleton.module.css";

const SKELETON_CARDS = [1, 2, 3, 4, 5, 6, 7, 8];

const AssetGridSkeleton = () => (
  <section
    aria-busy="true"
    aria-label="Loading assets"
    className={styles.section}
  >
    {SKELETON_CARDS.map((key: number) => (
      <article aria-hidden="true" className={styles.article} key={key}>
        <div className={styles.header}>
          <div className={styles.titleGroup}>
            <div className={`${styles.bone} ${styles.title}`} />
            <div className={`${styles.bone} ${styles.subtitle}`} />
          </div>
          <div className={`${styles.bone} ${styles.badge}`} />
        </div>
        <div className={styles.body}>
          <div className={`${styles.bone} ${styles.row}`} />
          <div className={`${styles.bone} ${styles.rowShort}`} />
        </div>
        <div className={styles.footer}>
          <div className={`${styles.bone} ${styles.checkbox}`} />
          <div className={`${styles.bone} ${styles.button}`} />
        </div>
      </article>
    ))}
  </section>
);

export default AssetGridSkeleton;
