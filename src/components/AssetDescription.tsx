import type { AssetSummary } from "types/assets";
import styles from "./AssetDescription.module.css";

type AssetDescriptionProps = Readonly<{
  asset: Pick<
    AssetSummary,
    "year" | "make" | "model" | "license_plate" | "total_docs"
  >;
}>;

const AssetDescription = ({ asset }: AssetDescriptionProps) => {
  const details = [
    { label: "Year", value: asset.year ?? "—" },
    { label: "Make", value: asset.make || "—" },
    { label: "Model", value: asset.model || "—" },
    { label: "Plate", value: asset.license_plate || "—" },
    { label: "Documents", value: asset.total_docs },
  ];

  return (
    <dl className={styles.dl}>
      {details.map(({ label, value }) => (
        <div key={label} className={styles.detail}>
          <dt className={styles.dt}>{label}</dt>
          <dd className={styles.dd}>{value}</dd>
        </div>
      ))}
    </dl>
  );
};

export default AssetDescription;
