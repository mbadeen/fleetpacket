"use client";

import type { ComplianceRecord } from "types/compliance";
import {
  getComplianceStatus,
  RECORD_CATEGORY_LABELS,
} from "utils/compliance";
import ComplianceBadge from "components/ComplianceBadge";
import ComplianceRecordActions from "components/ComplianceRecordActions";
import ExpandableText from "components/ExpandableText";

import styles from "./ComplianceRecordCard.module.css";

const DEMO_COMPANY_ID = "11111111-1111-1111-1111-111111111111";

type ComplianceRecordCardProps = Readonly<{
  assetId: string;
  record: ComplianceRecord;
  fileUrl: string | null;
  isIncludedInPacket: boolean;
  onTogglePacketInclusion: (recordId: string, nextValue: boolean) => void;
}>;

const IMAGE_EXTENSIONS = /\.(jpg|jpeg|png|webp)$/i;

const isImageFile = (fileName: string | null): boolean =>
  Boolean(fileName && IMAGE_EXTENSIONS.test(fileName));

const ComplianceRecordCard = ({
  assetId,
  record,
  fileUrl,
  isIncludedInPacket,
  onTogglePacketInclusion,
}: ComplianceRecordCardProps) => {
  const complianceStatus = getComplianceStatus(
    record.is_expired,
    record.is_expiring_soon,
  );

  const isImage = isImageFile(record.file_name);
  const isArchived = record.status === "ARCHIVED";

  const expirationDisplay = record.does_not_expire
    ? "Does not expire"
    : record.expiration_date || "—";

  const details = [
    { label: "Reference Number", value: record.reference_number || "—" },
    { label: "Expiration", value: expirationDisplay },
    { label: "Status", value: isArchived ? "Archived" : "Active" },
  ];

  const previewContent =
    isImage && fileUrl ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={fileUrl}
        alt={record.title}
        className={styles.previewImage}
      />
    ) : (
      <div className={styles.pdfPreview}>
        <span className={styles.fileBadge}>PDF</span>
        <span className={styles.fileName}>
          {record.file_name || "Document"}
        </span>
        <span className={styles.previewHint}>Open in new tab</span>
      </div>
    );

  const isSelectedActive = !isArchived && isIncludedInPacket;

  return (
    <article
      className={`${styles.article} ${isSelectedActive ? styles.selected : ""}`.trim()}
    >
      {fileUrl ? (
        <a
          href={fileUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View document ${record.title}`}
          className={styles.previewLink}
        >
          {previewContent}
        </a>
      ) : (
        <div className={styles.emptyPreview}>
          <span>No file attached</span>
        </div>
      )}

      <header className={styles.header}>
        <div className={styles.titleGroup}>
          <h3 className={styles.title} title={record.title}>
            {record.title}
          </h3>
          <p
            className={styles.category}
            title={RECORD_CATEGORY_LABELS[record.record_category]}
          >
            {RECORD_CATEGORY_LABELS[record.record_category]}
          </p>
        </div>
        <ComplianceBadge status={complianceStatus} />
      </header>

      <dl className={styles.dl}>
        {details.map(({ label, value }) => (
          <div key={label} className={styles.detail}>
            <dt className={styles.dt}>{label}</dt>
            <dd className={styles.dd} title={value}>
              {value}
            </dd>
          </div>
        ))}
        <ExpandableText label="Notes" text={record.notes} />
      </dl>

      <footer className={styles.footer}>
        {!isArchived && (
          <label className={styles.label}>
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={isIncludedInPacket}
              onChange={(event) =>
                onTogglePacketInclusion(record.id, event.target.checked)
              }
              aria-label={`Include ${record.title} in packet`}
            />
            <span>Add to packet</span>
          </label>
        )}
        <div className={styles.actions}>
          <ComplianceRecordActions
            companyId={DEMO_COMPANY_ID}
            assetId={assetId}
            recordId={record.id}
            recordTitle={record.title}
            isArchived={isArchived}
          />
        </div>
      </footer>
    </article>
  );
};

export default ComplianceRecordCard;
