import type { AssetType, OwnershipType } from "types/assets";

export const ASSET_TYPE_LABELS: Record<AssetType, string> = {
  TRUCK: "Truck",
  TRAILER: "Trailer",
  HEAVY_EQUIPMENT: "Heavy Equipment",
};

export const OWNERSHIP_TYPE_LABELS: Record<OwnershipType, string> = {
  OWNED: "Owned",
  LEASED: "Leased",
  FINANCED: "Financed",
};
