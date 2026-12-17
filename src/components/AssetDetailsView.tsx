import { notFound } from "next/navigation";
import { getAssetDetailsById } from "server/db/assets";
import { ASSET_TYPE_LABELS } from "utils/assets";
import AssetDetailsDescription from "./AssetDetailsDescription";
import ButtonLink from "./ButtonLink";
import ComplianceRecordCard from "./ComplianceRecordCard";

import styles from "./AssetDetailsView.module.css";

type AssetDetailsViewProps = Readonly<{
  params: Promise<{ id: string }>;
}>;

const AssetDetailsView = async ({ params }: AssetDetailsViewProps) => {
  const { id } = await params;
  const asset = await getAssetDetailsById(id);

  if (!asset) {
    notFound();
  }

  return (
    <>
      <header className={styles.header}>
        <article>
          <h1>{asset.unit_number}</h1>
          <p>{ASSET_TYPE_LABELS[asset.asset_type]}</p>
        </article>
        <ButtonLink href="/assets" variant="secondary">
          Back to Assets
        </ButtonLink>
      </header>

      <section aria-label="Asset specifications">
        <AssetDetailsDescription asset={asset} />
      </section>

      <section
        className={styles.recordsSection}
        aria-labelledby="records-heading"
      >
        <h2 id="records-heading">Compliance Records</h2>
        {asset.records.length === 0 ? (
          <p className={styles.emptyState}>
            No compliance records found for this asset.
          </p>
        ) : (
          <div className={styles.recordsGrid}>
            {asset.records.map((record) => (
              <ComplianceRecordCard key={record.id} record={record} />
            ))}
          </div>
        )}
      </section>
    </>
  );
};

export default AssetDetailsView;

