import { notFound } from "next/navigation";
import { getAssetDetailsById } from "server/db/assets";
import { getComplianceFileUrl } from "server/storage";
import { ASSET_TYPE_LABELS } from "utils/assets";
import AssetDetailsActions from "components/AssetDetailsActions";
import AssetDetailsDescription from "components/AssetDetailsDescription";
import ComplianceRecordGrid from "components/ComplianceRecordGrid";

import styles from "./AssetDetailsView.module.css";

const DEMO_COMPANY_ID = "11111111-1111-1111-1111-111111111111";

type AssetDetailsViewProps = Readonly<{
  params: Promise<{ id: string }>;
}>;

const AssetDetailsView = async ({ params }: AssetDetailsViewProps) => {
  const { id } = await params;
  const asset = await getAssetDetailsById(id);

  if (!asset) {
    notFound();
  }

  const recordsWithUrls = asset.records.map((record) => ({
    ...record,
    fileUrl: getComplianceFileUrl(record.s3_key),
  }));

  return (
    <>
      <header className={styles.header}>
        <article>
          <h1>{asset.unit_number}</h1>
          <p>{ASSET_TYPE_LABELS[asset.asset_type]}</p>
        </article>
        <div className={styles.actions}>
          <AssetDetailsActions
            companyId={DEMO_COMPANY_ID}
            assetId={asset.id}
            unitNumber={asset.unit_number}
            isActive={asset.is_active}
          />
        </div>
      </header>

      <section aria-label="Asset specifications">
        <AssetDetailsDescription asset={asset} />
      </section>

      <section
        className={styles.recordsSection}
        aria-labelledby="records-heading"
      >
        <h2 id="records-heading">Compliance Records</h2>
        <ComplianceRecordGrid assetId={asset.id} records={recordsWithUrls} />
      </section>
    </>
  );
};

export default AssetDetailsView;
