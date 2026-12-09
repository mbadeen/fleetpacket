import 'server-only';
import pool from 'server/db';
import type { AssetSummary } from 'types/assets';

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
