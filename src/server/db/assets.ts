import 'server-only';
import pool from 'server/db';
import type { AssetDetail, AssetSummary } from 'types/assets';

export const getAssetsWithComplianceSummary = async (
  companyId: string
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
      AND a.is_active = TRUE
    GROUP BY a.id, a.unit_number, a.asset_type, a.year, a.make, a.model, a.license_plate
    ORDER BY a.unit_number ASC;
  `;

  const { rows } = await pool.query<AssetSummary>(query, [companyId]);
  return rows;
};

export const getAssetDetailsById = async (
  assetId: string
): Promise<AssetDetail | null> => {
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
        a.is_leased_or_financed,
        a.qr_token,
        COUNT(cr.id)::int AS total_docs,
        COUNT(cr.id) FILTER (
            WHERE cr.does_not_expire = FALSE
              AND cr.expiration_date < CURRENT_DATE
        )::int AS expired_docs,
        COUNT(cr.id) FILTER (
            WHERE cr.does_not_expire = FALSE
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
                    'file_name', cr.file_name,
                    's3_key', cr.s3_key,
                    'does_not_expire', cr.does_not_expire,
                    'expiration_date', cr.expiration_date::text,
                    'status', cr.status,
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
                    cr.does_not_expire ASC,
                    cr.expiration_date ASC NULLS LAST,
                    cr.title ASC
            ) FILTER (WHERE cr.id IS NOT NULL),
            '[]'::json
        ) AS records
    FROM assets a
    LEFT JOIN compliance_records cr
        ON cr.asset_id = a.id
       AND cr.status = 'ACTIVE'
    WHERE a.id::text = $1
      AND a.is_active = TRUE
    GROUP BY a.id;
  `;

  const { rows } = await pool.query<AssetDetail>(query, [assetId]);
  return rows[0] ?? null;
};
