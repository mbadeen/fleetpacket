"use server";

import { revalidatePath } from "next/cache";
import {
  archiveAssetById,
  deleteAssetById,
  insertAsset,
  restoreAssetById,
  updateAsset,
} from "server/db/assets";
import { deleteComplianceFile } from "server/storage";
import type {
  AssetType,
  CreateAssetActionState,
  OwnershipType,
  UpdateAssetActionState,
} from "types/assets";
import type { ActionState } from "types/ui";
import { ASSET_TYPE_LABELS, OWNERSHIP_TYPE_LABELS } from "utils/assets";
import { toOptionalString } from "utils/ui";

const VALID_ASSET_TYPES = new Set(Object.keys(ASSET_TYPE_LABELS));
const VALID_OWNERSHIP_TYPES = new Set(Object.keys(OWNERSHIP_TYPE_LABELS));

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

  if (!assetTypeRaw || !VALID_ASSET_TYPES.has(assetTypeRaw)) {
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

  if (!VALID_OWNERSHIP_TYPES.has(ownershipRaw)) {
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

export const updateAssetAction = async (
  companyId: string,
  assetId: string,
  _prevState: UpdateAssetActionState,
  formData: FormData,
): Promise<UpdateAssetActionState> => {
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

  if (!assetTypeRaw || !VALID_ASSET_TYPES.has(assetTypeRaw)) {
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

  if (!VALID_OWNERSHIP_TYPES.has(ownershipRaw)) {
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
    const updated = await updateAsset({
      id: assetId,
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

    if (!updated) {
      return {
        status: "error",
        message: "Asset not found or unable to update.",
      };
    }

    revalidatePath(`/assets/${assetId}`);
    revalidatePath("/assets");

    return {
      status: "success",
      message: `${unitNumber} updated.`,
    };
  } catch {
    return {
      status: "error",
      message: "Unable to update asset. Please try again.",
    };
  }
};

export const archiveAssetAction = async (
  companyId: string,
  assetId: string,
): Promise<ActionState> => {
  try {
    const archived = await archiveAssetById(companyId, assetId);

    if (!archived) {
      return { status: "error", message: "Asset not found." };
    }

    revalidatePath(`/assets/${assetId}`);
    revalidatePath("/assets");

    return { status: "success", message: "Asset archived." };
  } catch {
    return { status: "error", message: "Unable to archive asset." };
  }
};

export const restoreAssetAction = async (
  companyId: string,
  assetId: string,
): Promise<ActionState> => {
  try {
    const restored = await restoreAssetById(companyId, assetId);

    if (!restored) {
      return { status: "error", message: "Asset not found." };
    }

    revalidatePath(`/assets/${assetId}`);
    revalidatePath("/assets");

    return { status: "success", message: "Asset restored." };
  } catch {
    return { status: "error", message: "Unable to restore asset." };
  }
};

export const deleteAssetAction = async (
  companyId: string,
  assetId: string,
): Promise<ActionState> => {
  try {
    const { deleted, s3Keys } = await deleteAssetById(companyId, assetId);

    if (!deleted) {
      return { status: "error", message: "Asset not found." };
    }

    await Promise.all(s3Keys.map((key) => deleteComplianceFile(key)));

    revalidatePath("/assets");

    return { status: "success", message: "Asset permanently deleted." };
  } catch {
    return { status: "error", message: "Unable to delete asset." };
  }
};
