// export type AssetType = 'TRUCK' | 'TRAILER' | 'HEAVY_EQUIPMENT';

// export type AssetSummary = Readonly<{
//   id: string;
//   unit_number: string;
//   asset_type: AssetType;
//   year: number | null;
//   make: string | null;
//   model: string | null;
//   // vin: string | null;
//   license_plate: string | null;
//   total_docs: number;
//   expired_docs: number;
//   expiring_soon_docs: number;
// }>;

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

export type AssetType = 'TRUCK' | 'TRAILER' | 'HEAVY_EQUIPMENT';

export type ComplianceStatus = 'COMPLIANT' | 'EXPIRING' | 'OVERDUE';
