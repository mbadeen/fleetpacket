export type ComplianceStatus = "COMPLIANT" | "EXPIRING" | "OVERDUE";

export type DocStatus = "ACTIVE" | "ARCHIVED";

export type CompanyRecordCategory =
  | "USDOT_AUTHORITY"
  | "MC_AUTHORITY"
  | "COMMERCIAL_AUTO_COI"
  | "W9_FORM"
  | "IFTA_LICENSE"
  | "IRP_CREDENTIALS"
  | "OTHER";

export type AssetRecordCategory =
  | "REGISTRATION"
  | "ANNUAL_DOT_INSPECTION"
  | "FORM_2290_HVUT"
  | "LIENHOLDER_COI"
  | "OWNERSHIP_TITLE"
  | "OVERSIZE_OVERWEIGHT_PERMIT"
  | "MUNICIPAL_OPERATING_PERMIT"
  | "FIRE_SAFETY_INSPECTION"
  | "OTHER";

export type RecordCategory = CompanyRecordCategory | AssetRecordCategory;

export type ComplianceRecord = Readonly<{
  id: string;
  record_category: RecordCategory;
  title: string;
  reference_number: string | null;
  file_name: string | null;
  s3_key: string | null;
  does_not_expire: boolean;
  expiration_date: string | null;
  status: DocStatus;
  is_expired: number;
  is_expiring_soon: number;
}>;
