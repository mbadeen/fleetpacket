import type { ActionState, FormFieldErrors } from "types/ui";
import type { ComplianceRecord } from "types/compliance";

export type AssetType = "TRUCK" | "TRAILER" | "HEAVY_EQUIPMENT";

export type OwnershipType = "OWNED" | "LEASED" | "FINANCED";

export type AssetSummary = Readonly<{
  id: string;
  unit_number: string;
  asset_type: AssetType;
  year: number | null;
  make: string | null;
  model: string | null;
  license_plate: string | null;
  is_active: boolean;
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
  is_active: boolean;
  qr_token: string;
  total_docs: number;
  expired_docs: number;
  expiring_soon_docs: number;
  records: readonly ComplianceRecord[];
}>;

export type EditableAsset = Readonly<{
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

export type UpdateAssetInput = Readonly<{
  id: string;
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

export type AssetFieldErrors = FormFieldErrors<
  "unit_number" | "asset_type" | "year" | "plate_state" | "ownership_type"
>;

export type CreateAssetActionState = ActionState<
  AssetFieldErrors,
  { readonly assetId?: string }
>;

export type UpdateAssetActionState = ActionState<AssetFieldErrors>;
