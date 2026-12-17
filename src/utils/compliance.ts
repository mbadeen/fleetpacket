// src/utils/compliance.ts
import type { ComplianceStatus, RecordCategory } from "types/compliance";

export const RECORD_CATEGORY_LABELS: Record<RecordCategory, string> = {
  USDOT_AUTH: "USDOT Authority",
  MC_AUTH: "MC Authority",
  AUTO_COI: "Commercial Auto COI",
  W9_FORM: "W-9 Form",
  REGISTRATION: "Registration",
  ANNUAL_DOT: "Annual DOT Inspection",
  LIENHOLDER_COI: "Lienholder COI",
  OWNERSHIP: "Ownership",
};

export const getComplianceStatus = (
  expiredDocs: number,
  expiringSoonDocs: number
): ComplianceStatus => {
  if (expiredDocs > 0) {
    return "OVERDUE";
  }

  if (expiringSoonDocs > 0) {
    return "EXPIRING";
  }

  return "COMPLIANT";
};
