import type { ComplianceRecord } from "types/compliance";
import ComplianceRecordCard from "components/ComplianceRecordCard";

import styles from "./ComplianceRecordGrid.module.css";

type ComplianceRecordGridProps = Readonly<{
  assetId: string;
  records: readonly ComplianceRecord[];
}>;

const ComplianceRecordGrid = ({
  assetId,
  records,
}: ComplianceRecordGridProps) => {
  if (records.length === 0) {
    return (
      <div className={styles.empty}>
        <p>No compliance records found for this asset.</p>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {records.map((record) => (
        <ComplianceRecordCard
          key={record.id}
          assetId={assetId}
          record={record}
        />
      ))}
    </div>
  );
};

export default ComplianceRecordGrid;
