export type ComplianceStatus = 'COMPLIANT' | 'EXPIRING' | 'OVERDUE';

export type DocStatus = 'ACTIVE' | 'ARCHIVED';

export type RecordCategory =
  | 'USDOT_AUTH'
  | 'MC_AUTH'
  | 'AUTO_COI'
  | 'W9_FORM'
  | 'REGISTRATION'
  | 'ANNUAL_DOT'
  | 'LIENHOLDER_COI'
  | 'OWNERSHIP';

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
