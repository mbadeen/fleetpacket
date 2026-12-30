import type { AssetSummary } from "types/assets";

import styles from "./AssetDescription.module.css";

type AssetDescriptionProps = Readonly<{
  asset: AssetSummary;
}>;

const AssetDescription = ({ asset }: AssetDescriptionProps) => {
  const vehicle = [asset.year, asset.make, asset.model]
    .filter(Boolean)
    .join(" ");

  const details = [
    { label: "Vehicle", value: vehicle || "—" },
    { label: "License Plate", value: asset.license_plate || "—" },
    { label: "Total Records", value: asset.total_docs },
    { label: "Status", value: asset.is_active ? "Active" : "Archived" },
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
