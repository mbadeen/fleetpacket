import type { AssetDetail } from "types/assets";
import { OWNERSHIP_TYPE_LABELS } from "utils/assets";
import styles from "./AssetDetailsDescription.module.css";

type AssetDetailsDescriptionProps = Readonly<{
  asset: Pick<
    AssetDetail,
    | "year"
    | "make"
    | "model"
    | "vin"
    | "license_plate"
    | "plate_state"
    | "is_over_10k_lbs"
    | "is_interstate"
    | "ownership_type"
  >;
}>;

const AssetDetailsDescription = ({ asset }: AssetDetailsDescriptionProps) => {
  const details = [
    { label: "Year", value: asset.year ?? "—" },
    { label: "Make", value: asset.make || "—" },
    { label: "Model", value: asset.model || "—" },
    { label: "VIN", value: asset.vin || "—" },
    { label: "License Plate", value: asset.license_plate || "—" },
    { label: "Plate State", value: asset.plate_state || "—" },
    { label: "Over 10,000 lbs", value: asset.is_over_10k_lbs ? "Yes" : "No" },
    { label: "Interstate", value: asset.is_interstate ? "Yes" : "No" },
    {
      label: "Ownership Type",
      value: OWNERSHIP_TYPE_LABELS[asset.ownership_type],
    },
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

export default AssetDetailsDescription;
