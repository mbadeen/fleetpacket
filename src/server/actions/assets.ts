"use server";

import { revalidatePath } from "next/cache";
import { insertAsset } from "server/db/assets";
import type { AssetType, OwnershipType } from "types/assets";

export type AssetFieldErrors = Readonly<{
  unit_number?: string;
  asset_type?: string;
  year?: string;
  plate_state?: string;
  ownership_type?: string;
}>;

export type CreateAssetActionState = Readonly<{
  status: "idle" | "success" | "error";
  message: string;
  assetId?: string;
  fieldErrors?: AssetFieldErrors;
}>;

const VALID_ASSET_TYPES = new Set<AssetType>([
  "TRUCK",
  "TRAILER",
  "HEAVY_EQUIPMENT",
]);

const VALID_OWNERSHIP_TYPES = new Set<OwnershipType>([
  "OWNED",
  "LEASED",
  "FINANCED",
]);

const toOptionalString = (value: FormDataEntryValue | null): string | null => {
  if (typeof value !== "string") {
    return null;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
};

export const createAssetAction = async (
  companyId: string,
  _prevState: CreateAssetActionState,
  formData: FormData,
): Promise<CreateAssetActionState> => {
  const unitNumber = toOptionalString(formData.get("unit_number"));
  const assetTypeRaw = toOptionalString(formData.get("asset_type"));
  const yearRaw = toOptionalString(formData.get("year"));
  const make = toOptionalString(formData.get("make"));
  const model = toOptionalString(formData.get("model"));
  const vin = toOptionalString(formData.get("vin"))?.toUpperCase() ?? null;
  const licensePlate =
    toOptionalString(formData.get("license_plate"))?.toUpperCase() ?? null;
  const plateState =
    toOptionalString(formData.get("plate_state"))?.toUpperCase() ?? null;
  const isOver10kLbs = formData.get("is_over_10k_lbs") === "on";
  const isInterstate = formData.get("is_interstate") === "on";
  const ownershipRaw =
    toOptionalString(formData.get("ownership_type")) ?? "OWNED";

  const fieldErrors: {
    unit_number?: string;
    asset_type?: string;
    year?: string;
    plate_state?: string;
    ownership_type?: string;
  } = {};

  if (!unitNumber) {
    fieldErrors.unit_number = "Unit number is required.";
  }

  if (
    !assetTypeRaw ||
    !VALID_ASSET_TYPES.has(assetTypeRaw as AssetType)
  ) {
    fieldErrors.asset_type = "Please select a valid asset type.";
  }

  let parsedYear: number | null = null;
  if (yearRaw !== null) {
    const yearNum = Number(yearRaw);
    const maxYear = new Date().getFullYear() + 1;
    if (!Number.isInteger(yearNum) || yearNum < 1900 || yearNum > maxYear) {
      fieldErrors.year = `Enter a valid year between 1900 and ${maxYear}.`;
    } else {
      parsedYear = yearNum;
    }
  }

  if (plateState && plateState.length !== 2) {
    fieldErrors.plate_state = "Use a 2-letter state code (e.g., MI).";
  }

  if (!VALID_OWNERSHIP_TYPES.has(ownershipRaw as OwnershipType)) {
    fieldErrors.ownership_type = "Please select a valid ownership type.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      fieldErrors,
    };
  }

  try {
    const created = await insertAsset({
      company_id: companyId,
      unit_number: unitNumber!,
      asset_type: assetTypeRaw as AssetType,
      year: parsedYear,
      make,
      model,
      vin,
      license_plate: licensePlate,
      plate_state: plateState,
      is_over_10k_lbs: isOver10kLbs,
      is_interstate: isInterstate,
      ownership_type: ownershipRaw as OwnershipType,
    });

    revalidatePath("/assets");

    return {
      status: "success",
      message: `${unitNumber} added to fleet.`,
      assetId: created.id,
    };
  } catch {
    return {
      status: "error",
      message: "Unable to save asset. Please try again.",
    };
  }
};
