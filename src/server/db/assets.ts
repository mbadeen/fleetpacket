import "server-only";
import pool from "server/db";
import type {
  AssetDetail,
  AssetSummary,
  EditableAsset,
  NewAssetInput,
  UpdateAssetInput,
} from "types/assets";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const getAssetsWithComplianceSummary = async (
  companyId: string,
): Promise<readonly AssetSummary[]> => {
  const query = `
    SELECT
        a.id,
        a.unit_number,
        a.asset_type,
        a.year,
        a.make,
        a.model,
        a.license_plate,
        a.is_active,
        COUNT(cr.id)::int AS total_docs,
        COUNT(cr.id) FILTER (
            WHERE cr.does_not_expire = FALSE
              AND cr.expiration_date < CURRENT_DATE
        )::int AS expired_docs,
        COUNT(cr.id) FILTER (
            WHERE cr.does_not_expire = FALSE
              AND cr.expiration_date >= CURRENT_DATE
              AND cr.expiration_date <= CURRENT_DATE + INTERVAL '30 days'
        )::int AS expiring_soon_docs
    FROM assets a
    LEFT JOIN compliance_records cr
        ON cr.asset_id = a.id
       AND cr.status = 'ACTIVE'
    WHERE a.company_id = $1
    GROUP BY a.id, a.unit_number, a.asset_type, a.year, a.make, a.model, a.license_plate, a.is_active
    ORDER BY a.is_active DESC, a.unit_number ASC;
  `;

  const { rows } = await pool.query<AssetSummary>(query, [companyId]);
  return rows;
};

export const getAssetDetailsById = async (
  assetId: string,
): Promise<AssetDetail | null> => {
  if (!UUID_REGEX.test(assetId)) {
    return null;
  }

  const query = `
    SELECT
        a.id,
        a.unit_number,
        a.asset_type,
        a.year,
        a.make,
        a.model,
        a.vin,
        a.license_plate,
        a.plate_state,
        a.is_over_10k_lbs,
        a.is_interstate,
        a.ownership_type,
        a.is_active,
        a.qr_token,
        COUNT(cr.id) FILTER (
            WHERE cr.status = 'ACTIVE'
        )::int AS total_docs,
        COUNT(cr.id) FILTER (
            WHERE cr.status = 'ACTIVE'
              AND cr.does_not_expire = FALSE
              AND cr.expiration_date < CURRENT_DATE
        )::int AS expired_docs,
        COUNT(cr.id) FILTER (
            WHERE cr.status = 'ACTIVE'
              AND cr.does_not_expire = FALSE
              AND cr.expiration_date >= CURRENT_DATE
              AND cr.expiration_date <= CURRENT_DATE + INTERVAL '30 days'
        )::int AS expiring_soon_docs,
        COALESCE(
            json_agg(
                json_build_object(
                    'id', cr.id,
                    'record_category', cr.record_category,
                    'title', cr.title,
                    'reference_number', cr.reference_number,
                    'notes', cr.notes,
                    'file_name', cr.file_name,
                    's3_key', cr.s3_key,
                    'does_not_expire', cr.does_not_expire,
                    'expiration_date', cr.expiration_date::text,
                    'status', cr.status,
                    'include_in_packet', cr.include_in_packet,
                    'is_expired', CASE
                        WHEN cr.does_not_expire = FALSE
                         AND cr.expiration_date < CURRENT_DATE THEN 1
                        ELSE 0
                    END,
                    'is_expiring_soon', CASE
                        WHEN cr.does_not_expire = FALSE
                         AND cr.expiration_date >= CURRENT_DATE
                         AND cr.expiration_date <= CURRENT_DATE + INTERVAL '30 days' THEN 1
                        ELSE 0
                    END
                )
                ORDER BY
                    cr.status ASC,
                    cr.does_not_expire ASC,
                    cr.expiration_date ASC NULLS LAST,
                    cr.title ASC
            ) FILTER (WHERE cr.id IS NOT NULL),
            '[]'::json
        ) AS records
    FROM assets a
    LEFT JOIN compliance_records cr
        ON cr.asset_id = a.id
    WHERE a.id = $1
    GROUP BY a.id;
  `;

  const { rows } = await pool.query<AssetDetail>(query, [assetId]);
  return rows[0] ?? null;
};

export const getEditableAssetById = async (
  companyId: string,
  assetId: string,
): Promise<EditableAsset | null> => {
  if (!UUID_REGEX.test(assetId)) {
    return null;
  }

  const { rows } = await pool.query<EditableAsset>(
    `
    SELECT
      id,
      unit_number,
      asset_type,
      year,
      make,
      model,
      vin,
      license_plate,
      plate_state,
      is_over_10k_lbs,
      is_interstate,
      ownership_type
    FROM assets
    WHERE id = $1
      AND company_id = $2
      AND is_active = TRUE
    `,
    [assetId, companyId],
  );

  return rows[0] ?? null;
};

export const insertAsset = async (
  input: NewAssetInput,
): Promise<{ id: string }> => {
  const qrToken = `qr_${crypto.randomUUID()}`;

  const query = `
    INSERT INTO assets (
      company_id,
      unit_number,
      asset_type,
      year,
      make,
      model,
      vin,
      license_plate,
      plate_state,
      is_over_10k_lbs,
      is_interstate,
      ownership_type,
      qr_token
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
    RETURNING id;
  `;

  const values = [
    input.company_id,
    input.unit_number,
    input.asset_type,
    input.year,
    input.make,
    input.model,
    input.vin,
    input.license_plate,
    input.plate_state,
    input.is_over_10k_lbs,
    input.is_interstate,
    input.ownership_type,
    qrToken,
  ];

  const { rows } = await pool.query<{ id: string }>(query, values);
  return rows[0];
};

export const updateAsset = async (
  input: UpdateAssetInput,
): Promise<boolean> => {
  const { rowCount } = await pool.query(
    `
    UPDATE assets
    SET
      unit_number = $1,
      asset_type = $2,
      year = $3,
      make = $4,
      model = $5,
      vin = $6,
      license_plate = $7,
      plate_state = $8,
      is_over_10k_lbs = $9,
      is_interstate = $10,
      ownership_type = $11
    WHERE id = $12
      AND company_id = $13
      AND is_active = TRUE
    `,
    [
      input.unit_number,
      input.asset_type,
      input.year,
      input.make,
      input.model,
      input.vin,
      input.license_plate,
      input.plate_state,
      input.is_over_10k_lbs,
      input.is_interstate,
      input.ownership_type,
      input.id,
      input.company_id,
    ],
  );

  return (rowCount ?? 0) > 0;
};

export const archiveAssetById = async (
  companyId: string,
  assetId: string,
): Promise<boolean> => {
  if (!UUID_REGEX.test(assetId)) {
    return false;
  }

  const { rowCount } = await pool.query(
    `
    UPDATE assets
    SET is_active = FALSE
    WHERE id = $1
      AND company_id = $2
      AND is_active = TRUE
    `,
    [assetId, companyId],
  );

  return (rowCount ?? 0) > 0;
};

export const restoreAssetById = async (
  companyId: string,
  assetId: string,
): Promise<boolean> => {
  if (!UUID_REGEX.test(assetId)) {
    return false;
  }

  const { rowCount } = await pool.query(
    `
    UPDATE assets
    SET is_active = TRUE
    WHERE id = $1
      AND company_id = $2
      AND is_active = FALSE
    `,
    [assetId, companyId],
  );

  return (rowCount ?? 0) > 0;
};

export const deleteAssetById = async (
  companyId: string,
  assetId: string,
): Promise<{ readonly deleted: boolean; readonly s3Keys: readonly string[] }> => {
  if (!UUID_REGEX.test(assetId)) {
    return { deleted: false, s3Keys: [] };
  }

  const { rows: fileRows } = await pool.query<{ s3_key: string }>(
    `
    SELECT s3_key
    FROM compliance_records
    WHERE asset_id = $1
      AND company_id = $2
      AND s3_key IS NOT NULL
    `,
    [assetId, companyId],
  );

  const { rowCount } = await pool.query(
    `
    DELETE FROM assets
    WHERE id = $1
      AND company_id = $2
    `,
    [assetId, companyId],
  );

  if ((rowCount ?? 0) === 0) {
    return { deleted: false, s3Keys: [] };
  }

  return {
    deleted: true,
    s3Keys: fileRows.map((row) => row.s3_key),
  };
};
