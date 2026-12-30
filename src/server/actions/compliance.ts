"use server";

import { revalidatePath } from "next/cache";
import {
  getComplianceRecordById,
  insertAssetComplianceRecord,
  updateAssetComplianceRecord,
} from "server/db/compliance";
import {
  buildComplianceStorageKey,
  deleteComplianceFile,
  uploadComplianceFile,
  validateComplianceFile,
} from "server/storage";
import type {
  AssetRecordCategory,
  CreateComplianceRecordActionState,
  UpdateComplianceRecordActionState,
} from "types/compliance";
import { ASSET_RECORD_CATEGORY_LABELS } from "utils/compliance";
import { toOptionalString } from "utils/ui";

const VALID_ASSET_CATEGORIES = new Set(
  Object.keys(ASSET_RECORD_CATEGORY_LABELS),
);

const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const MAX_NOTES_LENGTH = 2000;

export const createAssetComplianceRecordAction = async (
  companyId: string,
  assetId: string,
  _prevState: CreateComplianceRecordActionState,
  formData: FormData,
): Promise<CreateComplianceRecordActionState> => {
  const categoryRaw = toOptionalString(formData.get("record_category"));
  const title = toOptionalString(formData.get("title"));
  const referenceNumber = toOptionalString(formData.get("reference_number"));
  const notes = toOptionalString(formData.get("notes"));
  const doesNotExpire = formData.get("does_not_expire") === "on";
  const expirationDateRaw = toOptionalString(formData.get("expiration_date"));
  const fileValidation = validateComplianceFile(formData.get("file"));

  const fieldErrors: {
    record_category?: string;
    title?: string;
    notes?: string;
    file?: string;
    expiration_date?: string;
  } = {};

  if (!categoryRaw || !VALID_ASSET_CATEGORIES.has(categoryRaw)) {
    fieldErrors.record_category = "Please select a valid document category.";
  }

  if (!title) {
    fieldErrors.title = "Document title is required.";
  }

  if (notes && notes.length > MAX_NOTES_LENGTH) {
    fieldErrors.notes = `Notes must be ${MAX_NOTES_LENGTH} characters or fewer.`;
  }

  if (fileValidation && !fileValidation.ok) {
    fieldErrors.file = fileValidation.error;
  }

  let parsedExpirationDate: string | null = null;
  if (!doesNotExpire) {
    if (!expirationDateRaw || !ISO_DATE_REGEX.test(expirationDateRaw)) {
      fieldErrors.expiration_date =
        "Expiration date is required unless the document does not expire.";
    } else {
      parsedExpirationDate = expirationDateRaw;
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      fieldErrors,
    };
  }

  try {
    let s3Key: string | null = null;
    let fileName: string | null = null;

    if (fileValidation && fileValidation.ok) {
      fileName = fileValidation.file.name;
      s3Key = buildComplianceStorageKey(companyId, assetId, fileName);
      await uploadComplianceFile(fileValidation.file, s3Key);
    }

    const created = await insertAssetComplianceRecord({
      company_id: companyId,
      asset_id: assetId,
      record_category: categoryRaw as AssetRecordCategory,
      title: title!,
      reference_number: referenceNumber,
      notes,
      s3_key: s3Key,
      file_name: fileName,
      does_not_expire: doesNotExpire,
      expiration_date: parsedExpirationDate,
    });

    revalidatePath(`/assets/${assetId}`);
    revalidatePath("/assets");

    return {
      status: "success",
      message: `${title} added to compliance binder.`,
      recordId: created.id,
    };
  } catch {
    return {
      status: "error",
      message: "Unable to save compliance record. Please try again.",
    };
  }
};

export const updateAssetComplianceRecordAction = async (
  companyId: string,
  assetId: string,
  recordId: string,
  _prevState: UpdateComplianceRecordActionState,
  formData: FormData,
): Promise<UpdateComplianceRecordActionState> => {
  const existing = await getComplianceRecordById(companyId, assetId, recordId);
  if (!existing) {
    return {
      status: "error",
      message: "Compliance record not found.",
    };
  }

  const categoryRaw = toOptionalString(formData.get("record_category"));
  const title = toOptionalString(formData.get("title"));
  const referenceNumber = toOptionalString(formData.get("reference_number"));
  const notes = toOptionalString(formData.get("notes"));
  const doesNotExpire = formData.get("does_not_expire") === "on";
  const expirationDateRaw = toOptionalString(formData.get("expiration_date"));
  const fileValidation = validateComplianceFile(formData.get("file"));

  const fieldErrors: {
    record_category?: string;
    title?: string;
    notes?: string;
    file?: string;
    expiration_date?: string;
  } = {};

  if (!categoryRaw || !VALID_ASSET_CATEGORIES.has(categoryRaw)) {
    fieldErrors.record_category = "Please select a valid document category.";
  }

  if (!title) {
    fieldErrors.title = "Document title is required.";
  }

  if (notes && notes.length > MAX_NOTES_LENGTH) {
    fieldErrors.notes = `Notes must be ${MAX_NOTES_LENGTH} characters or fewer.`;
  }

  if (fileValidation && !fileValidation.ok) {
    fieldErrors.file = fileValidation.error;
  }

  let parsedExpirationDate: string | null = null;
  if (!doesNotExpire) {
    if (!expirationDateRaw || !ISO_DATE_REGEX.test(expirationDateRaw)) {
      fieldErrors.expiration_date =
        "Expiration date is required unless the document does not expire.";
    } else {
      parsedExpirationDate = expirationDateRaw;
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      fieldErrors,
    };
  }

  try {
    let nextS3Key = existing.s3_key;
    let nextFileName = existing.file_name;
    const hasNewFile = Boolean(fileValidation && fileValidation.ok);

    if (fileValidation && fileValidation.ok) {
      nextFileName = fileValidation.file.name;
      nextS3Key = buildComplianceStorageKey(companyId, assetId, nextFileName);
      await uploadComplianceFile(fileValidation.file, nextS3Key);
    }

    const updated = await updateAssetComplianceRecord({
      id: recordId,
      company_id: companyId,
      asset_id: assetId,
      record_category: categoryRaw as AssetRecordCategory,
      title: title!,
      reference_number: referenceNumber,
      notes,
      s3_key: nextS3Key,
      file_name: nextFileName,
      does_not_expire: doesNotExpire,
      expiration_date: parsedExpirationDate,
    });

    if (!updated) {
      return {
        status: "error",
        message: "Unable to update compliance record.",
      };
    }

    if (hasNewFile && existing.s3_key && existing.s3_key !== nextS3Key) {
      await deleteComplianceFile(existing.s3_key);
    }

    revalidatePath(`/assets/${assetId}`);
    revalidatePath("/assets");

    return {
      status: "success",
      message: `${title} updated.`,
    };
  } catch {
    return {
      status: "error",
      message: "Unable to update compliance record. Please try again.",
    };
  }
};
