import CardSkeleton from "components/CardSkeleton";
import styles from "./CardSkeletonGrid.module.css";

type CardSkeletonGridProps = Readonly<{
  count?: number;
  ariaLabel?: string;
}>;

const CardSkeletonGrid = ({
  count = 6,
  ariaLabel = "Loading items",
}: CardSkeletonGridProps) => (
  <section aria-busy="true" aria-label={ariaLabel} className={styles.section}>
    {Array.from({ length: count }, (_, index) => (
      <CardSkeleton key={index} />
    ))}
  </section>
);

export default CardSkeletonGrid;
