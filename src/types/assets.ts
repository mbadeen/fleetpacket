export type AssetType = 'TRUCK' | 'TRAILER' | 'HEAVY_EQUIPMENT';

export type ComplianceStatus = 'COMPLIANT' | 'EXPIRING' | 'OVERDUE';

export type DocStatus = 'ACTIVE' | 'ARCHIVED';

export type AssetSummary = Readonly<{
  id: string;
  unit_number: string;
  asset_type: AssetType;
  year: number | null;
  make: string | null;
  model: string | null;
  license_plate: string | null;
  total_docs: number;
  expired_docs: number;
  expiring_soon_docs: number;
}>;

export type ComplianceRecord = Readonly<{
  id: string;
  record_category: string;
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

export type AssetDetail = Readonly<{
  id: string;
  unit_number: string;
  asset_type: AssetType;
  year: number | null;
  make: string | null;
  model: string | null;
  vin: string | null;
  license_plate: string | null;
  plate_state: string | null;
  is_over_10k_lbs: boolean;
  is_interstate: boolean;
  is_leased_or_financed: boolean;
  qr_token: string;
  total_docs: number;
  expired_docs: number;
  expiring_soon_docs: number;
  records: readonly ComplianceRecord[];
}>;
