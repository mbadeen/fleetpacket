import "server-only";
import pool from "server/db";
import type {
  AssetRecordCategory,
  DocStatus,
  NewAssetComplianceRecordInput,
  UpdateAssetComplianceRecordInput,
} from "types/compliance";

export type EditableComplianceRecord = Readonly<{
  id: string;
  record_category: AssetRecordCategory;
  title: string;
  reference_number: string | null;
  notes: string | null;
  s3_key: string | null;
  file_name: string | null;
  does_not_expire: boolean;
  expiration_date: string | null;
}>;

export const insertAssetComplianceRecord = async (
  input: NewAssetComplianceRecordInput,
): Promise<{ readonly id: string }> => {
  const { rows } = await pool.query<{ id: string }>(
    `
    INSERT INTO compliance_records (
      company_id,
      scope,
      asset_id,
      record_category,
      title,
      reference_number,
      notes,
      s3_key,
      file_name,
      does_not_expire,
      expiration_date
    )
    VALUES ($1, 'ASSET', $2, $3, $4, $5, $6, $7, $8, $9, $10)
    RETURNING id
    `,
    [
      input.company_id,
      input.asset_id,
      input.record_category,
      input.title,
      input.reference_number,
      input.notes,
      input.s3_key,
      input.file_name,
      input.does_not_expire,
      input.expiration_date,
    ],
  );

  return rows[0];
};

export const getComplianceRecordById = async (
  companyId: string,
  assetId: string,
  recordId: string,
): Promise<EditableComplianceRecord | null> => {
  const { rows } = await pool.query<EditableComplianceRecord>(
    `
    SELECT
      id,
      record_category,
      title,
      reference_number,
      notes,
      s3_key,
      file_name,
      does_not_expire,
      TO_CHAR(expiration_date, 'YYYY-MM-DD') AS expiration_date
    FROM compliance_records
    WHERE id = $1
      AND asset_id = $2
      AND company_id = $3
      AND scope = 'ASSET'
    `,
    [recordId, assetId, companyId],
  );

  return rows[0] ?? null;
};

export const updateAssetComplianceRecord = async (
  input: UpdateAssetComplianceRecordInput,
): Promise<boolean> => {
  const { rowCount } = await pool.query(
    `
    UPDATE compliance_records
    SET
      record_category = $1,
      title = $2,
      reference_number = $3,
      notes = $4,
      s3_key = $5,
      file_name = $6,
      does_not_expire = $7,
      expiration_date = $8
    WHERE id = $9
      AND asset_id = $10
      AND company_id = $11
      AND scope = 'ASSET'
    `,
    [
      input.record_category,
      input.title,
      input.reference_number,
      input.notes,
      input.s3_key,
      input.file_name,
      input.does_not_expire,
      input.expiration_date,
      input.id,
      input.asset_id,
      input.company_id,
    ],
  );

  return (rowCount ?? 0) > 0;
};

export const updateComplianceRecordStatus = async (
  companyId: string,
  assetId: string,
  recordId: string,
  status: DocStatus,
): Promise<boolean> => {
  const { rowCount } = await pool.query(
    `
    UPDATE compliance_records
    SET status = $1
    WHERE id = $2
      AND asset_id = $3
      AND company_id = $4
      AND scope = 'ASSET'
    `,
    [status, recordId, assetId, companyId],
  );

  return (rowCount ?? 0) > 0;
};

export const updateComplianceRecordPacketInclusion = async (
  companyId: string,
  assetId: string,
  recordId: string,
  includeInPacket: boolean,
): Promise<boolean> => {
  const { rowCount } = await pool.query(
    `
    UPDATE compliance_records
    SET include_in_packet = $1
    WHERE id = $2
      AND asset_id = $3
      AND company_id = $4
      AND scope = 'ASSET'
    `,
    [includeInPacket, recordId, assetId, companyId],
  );

  return (rowCount ?? 0) > 0;
};

export const updateAllAssetRecordsPacketInclusion = async (
  companyId: string,
  assetId: string,
  includeInPacket: boolean,
): Promise<boolean> => {
  const { rowCount } = await pool.query(
    `
    UPDATE compliance_records
    SET include_in_packet = $1
    WHERE asset_id = $2
      AND company_id = $3
      AND scope = 'ASSET'
      AND status = 'ACTIVE'
    `,
    [includeInPacket, assetId, companyId],
  );

  return (rowCount ?? 0) > 0;
};

export const deleteComplianceRecordById = async (
  companyId: string,
  assetId: string,
  recordId: string,
): Promise<{ readonly deleted: boolean; readonly s3Key: string | null }> => {
  const { rows } = await pool.query<{ s3_key: string | null }>(
    `
    DELETE FROM compliance_records
    WHERE id = $1
      AND asset_id = $2
      AND company_id = $3
      AND scope = 'ASSET'
    RETURNING s3_key
    `,
    [recordId, assetId, companyId],
  );

  if (rows.length === 0) {
    return { deleted: false, s3Key: null };
  }

  return { deleted: true, s3Key: rows[0].s3_key };
};
