import type { ComplianceRecord } from "types/compliance";
import {
  getComplianceStatus,
  RECORD_CATEGORY_LABELS,
} from "utils/compliance";
import ButtonLink from "components/ButtonLink";
import ComplianceBadge from "components/ComplianceBadge";

import styles from "./ComplianceRecordCard.module.css";

type ComplianceRecordCardProps = Readonly<{
  record: ComplianceRecord;
}>;

const ComplianceRecordCard = ({ record }: ComplianceRecordCardProps) => {
  const complianceStatus = getComplianceStatus(
    record.is_expired,
    record.is_expiring_soon,
  );

  const expirationDisplay = record.does_not_expire
    ? "Does not expire"
    : record.expiration_date || "—";

  const details = [
    { label: "Reference Number", value: record.reference_number || "—" },
    { label: "Expiration", value: expirationDisplay },
    { label: "File", value: record.file_name || "—" },
    { label: "Archived", value: record.status === "ARCHIVED" ? "Yes" : "No" },
  ];

  const hasFile = Boolean(record.s3_key);

  return (
    <article className={styles.article}>
      <header className={styles.header}>
        <div>
          <h3>{record.title}</h3>
          <p className={styles.category}>
            {RECORD_CATEGORY_LABELS[record.record_category]}
          </p>
        </div>
        <ComplianceBadge status={complianceStatus} />
      </header>
      <dl className={styles.dl}>
        {details.map(({ label, value }) => (
          <div key={label} className={styles.detail}>
            <dt className={styles.dt}>{label}</dt>
            <dd className={styles.dd}>{value}</dd>
          </div>
        ))}
      </dl>
      <footer className={styles.footer}>
        <ButtonLink
          ariaLabel={`View document ${record.title}`}
          disabled={!hasFile}
          href="#"
          variant="secondary"
        >
          View Document
        </ButtonLink>
      </footer>
    </article>
  );
};

export default ComplianceRecordCard;
