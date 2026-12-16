import { Suspense } from "react";
import ButtonLink from "components/ButtonLink";
import AssetGrid from "components/AssetGrid";
import { getAssetsWithComplianceSummary } from "server/db/assets";
import styles from "./page.module.css";

const DEMO_COMPANY_ID = "11111111-1111-1111-1111-111111111111";

const AssetsPage = async () => {
  const assets = await getAssetsWithComplianceSummary(DEMO_COMPANY_ID);

  return (
    <>
      <header className={styles.header}>
        <article>
          <h1>Assets</h1>
          <p>Manage vehicles, equipment, and compliance records</p>
        </article>
        <ButtonLink href="/assets/new" variant="primary">
          + Add Asset
        </ButtonLink>
      </header>
      <Suspense fallback={<p>Loading fleet...</p>}>
        <AssetGrid assets={assets} />
      </Suspense>
    </>
  );
};

export default AssetsPage;
