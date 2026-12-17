import styles from "./EmptyState.module.css";

type EmptyStateProps = Readonly<{
  title: string;
  message: string;
}>;

const EmptyState = ({ title, message }: EmptyStateProps) => (
  <article className={styles.article}>
    <h2>{title}</h2>
    <p>{message}</p>
  </article>
);

export default EmptyState;
