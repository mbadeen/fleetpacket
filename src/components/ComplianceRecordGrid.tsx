import type { ComplianceRecord } from "types/compliance";
import ComplianceRecordCard from "components/ComplianceRecordCard";
import EmptyState from "components/EmptyState";

import styles from "./ComplianceRecordGrid.module.css";

type ComplianceRecordGridProps = Readonly<{
  records: readonly ComplianceRecord[];
}>;

const ComplianceRecordGrid = ({ records }: ComplianceRecordGridProps) =>
  records.length ? (
    <div className={styles.grid}>
      {records.map((record) => (
        <ComplianceRecordCard key={record.id} record={record} />
      ))}
    </div>
  ) : (
    <EmptyState
      title="No compliance records yet"
      message="Add an inspection, registration, or insurance document to start tracking compliance for this asset."
    />
  );

export default ComplianceRecordGrid;
