import type {
  AssetRecordCategory,
  CompanyRecordCategory,
  ComplianceStatus,
  RecordCategory,
} from "types/compliance";

export const COMPANY_RECORD_CATEGORY_LABELS: Record<
  CompanyRecordCategory,
  string
> = {
  USDOT_AUTHORITY: "USDOT Authority",
  MC_AUTHORITY: "MC Authority",
  COMMERCIAL_AUTO_COI: "Commercial Auto COI",
  W9_FORM: "W-9 Form",
  IFTA_LICENSE: "IFTA Fuel Tax License",
  IRP_CREDENTIALS: "IRP Apportioned Credentials",
  OTHER: "Other Compliance Document",
};

export const ASSET_RECORD_CATEGORY_LABELS: Record<AssetRecordCategory, string> =
  {
    REGISTRATION: "Registration / Cab Card",
    ANNUAL_DOT_INSPECTION: "Annual DOT Inspection",
    FORM_2290_HVUT: "IRS Form 2290 (HVUT Schedule 1)",
    LIENHOLDER_COI: "Lienholder COI",
    OWNERSHIP_TITLE: "Ownership / Title",
    OVERSIZE_OVERWEIGHT_PERMIT: "Oversize / Overweight Permit (State / MDOT)",
    MUNICIPAL_OPERATING_PERMIT: "Municipal / City Operating Permit",
    FIRE_SAFETY_INSPECTION: "Fire / Safety System Inspection",
    OTHER: "Other Compliance Document",
  };

export const RECORD_CATEGORY_LABELS: Record<RecordCategory, string> = {
  ...COMPANY_RECORD_CATEGORY_LABELS,
  ...ASSET_RECORD_CATEGORY_LABELS,
};

export const getComplianceStatus = (
  expiredDocs: number,
  expiringSoonDocs: number,
): ComplianceStatus => {
  if (expiredDocs > 0) {
    return "OVERDUE";
  }

  if (expiringSoonDocs > 0) {
    return "EXPIRING";
  }

  return "COMPLIANT";
};
