import formStyles from "components/Form.module.css";
import styles from "./FormSkeleton.module.css";

type FormSkeletonProps = Readonly<{
  fieldCount?: number;
}>;

const FormSkeleton = ({ fieldCount = 4 }: FormSkeletonProps) => (
  <div className={`${formStyles.form} ${styles.wrapper}`} aria-hidden="true">
    <div className={formStyles.section}>
      <div className={`${styles.skeleton} ${styles.heading}`} />
      <div className={formStyles.grid}>
        {Array.from({ length: fieldCount }, (_, index) => (
          <div key={index} className={`${styles.skeleton} ${styles.field}`} />
        ))}
      </div>
    </div>
    <div className={formStyles.footer}>
      <div className={`${styles.skeleton} ${styles.button}`} />
      <div className={`${styles.skeleton} ${styles.button}`} />
    </div>
  </div>
);

export default FormSkeleton;
