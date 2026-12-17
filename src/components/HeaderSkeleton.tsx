import styles from "./HeaderSkeleton.module.css";

const HeaderSkeleton = () => (
  <header aria-hidden="true" className={styles.header}>
    <div className={styles.titleGroup}>
      <div className={`${styles.bone} ${styles.title}`} />
      <div className={`${styles.bone} ${styles.subtitle}`} />
    </div>
    <div className={`${styles.bone} ${styles.button}`} />
  </header>
);

export default HeaderSkeleton;
