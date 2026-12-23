import type { ComplianceRecord } from "types/compliance";

export type AssetType = 'TRUCK' | 'TRAILER' | 'HEAVY_EQUIPMENT';

export type OwnershipType = 'OWNED' | 'LEASED' | 'FINANCED';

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
  ownership_type: OwnershipType;
  qr_token: string;
  total_docs: number;
  expired_docs: number;
  expiring_soon_docs: number;
  records: ComplianceRecord[];
}>;


export type NewAssetInput = Readonly<{
  company_id: string;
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
  ownership_type: OwnershipType;
}>;
