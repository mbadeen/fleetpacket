import "server-only";
import pool from "server/db";
import type { NewAssetComplianceRecordInput } from "types/compliance";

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
