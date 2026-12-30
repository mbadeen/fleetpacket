import "server-only";
import { existsSync } from "node:fs";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
]);

export const MAX_COMPLIANCE_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

export type ValidatedUpload =
  | { readonly ok: true; readonly file: File }
  | { readonly ok: false; readonly error: string };

export const validateComplianceFile = (
  entry: FormDataEntryValue | null,
): ValidatedUpload | null => {
  if (!entry || !(entry instanceof File) || entry.size === 0) {
    return null;
  }

  if (!ALLOWED_MIME_TYPES.has(entry.type)) {
    return {
      ok: false,
      error: "Upload a PDF, JPG, PNG, or WebP file.",
    };
  }

  if (entry.size > MAX_COMPLIANCE_FILE_BYTES) {
    return {
      ok: false,
      error: "File size must be 10 MB or smaller.",
    };
  }

  return { ok: true, file: entry };
};

const sanitizeFileName = (fileName: string): string =>
  fileName.replace(/[^a-zA-Z0-9._-]/g, "_");

export const buildComplianceStorageKey = (
  companyId: string,
  assetId: string,
  originalFileName: string,
): string => {
  const safeName = sanitizeFileName(originalFileName);
  return `companies/${companyId}/assets/${assetId}/${crypto.randomUUID()}-${safeName}`;
};

export const uploadComplianceFile = async (
  file: File,
  storageKey: string,
): Promise<void> => {
  const buffer = Buffer.from(await file.arrayBuffer());
  const destinationPath = path.join(
    process.cwd(),
    "public",
    "uploads",
    storageKey,
  );

  await mkdir(path.dirname(destinationPath), { recursive: true });
  await writeFile(destinationPath, buffer);
};

export const deleteComplianceFile = async (
  s3Key: string | null,
): Promise<void> => {
  if (!s3Key) {
    return;
  }

  const localFilePath = path.join(process.cwd(), "public", "uploads", s3Key);
  if (existsSync(localFilePath)) {
    await unlink(localFilePath);
  }
};

export const getComplianceFileUrl = (s3Key: string | null): string | null => {
  if (!s3Key) {
    return null;
  }

  const localFilePath = path.join(process.cwd(), "public", "uploads", s3Key);
  if (!existsSync(localFilePath)) {
    return null;
  }

  return `/uploads/${s3Key}`;
};
