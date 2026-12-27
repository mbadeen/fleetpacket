import { notFound } from "next/navigation";
import { getAssetDetailsById } from "server/db/assets";
import { ASSET_TYPE_LABELS } from "utils/assets";
import AssetDetailsDescription from "components/AssetDetailsDescription";
import ButtonLink from "components/ButtonLink";
import ComplianceRecordGrid from "components/ComplianceRecordGrid";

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
        <div className={styles.actions}>
          <ButtonLink href="/assets" variant="secondary">
            Back to Assets
          </ButtonLink>
          <ButtonLink
            href={`/assets/${asset.id}/records/new`}
            variant="primary"
          >
            Add Record
          </ButtonLink>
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
        <ComplianceRecordGrid records={asset.records} />
      </section>
    </>
  );
};

export default AssetDetailsView;
