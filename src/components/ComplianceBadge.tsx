import type { ComplianceStatus } from "types/assets";

import styles from "./ComplianceBadge.module.css";

type ComplianceBadgeProps = Readonly<{
  status: ComplianceStatus;
}>;

const STATUS_LABELS: Record<ComplianceStatus, string> = {
  COMPLIANT: "Compliant",
  EXPIRING: "Expiring Soon",
  OVERDUE: "Overdue",
};

const STATUS_STYLES: Record<ComplianceStatus, string> = {
  COMPLIANT: styles.compliant,
  EXPIRING: styles.expiring,
  OVERDUE: styles.overdue,
};

const ComplianceBadge = ({ status }: ComplianceBadgeProps) => 
  (
    <span className={`${styles.badge} ${STATUS_STYLES[status]}`}>
      {STATUS_LABELS[status]}
    </span>
  );


export default ComplianceBadge;
