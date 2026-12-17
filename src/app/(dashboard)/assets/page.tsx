import { Suspense } from "react";
import ButtonLink from "components/ButtonLink";
import CardSkeletonGrid from "components/CardSkeletonGrid";
import AssetGridView from "components/AssetGridView";

import styles from "./page.module.css";

const DEMO_COMPANY_ID = "11111111-1111-1111-1111-111111111111";

const AssetsPage = () => (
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
    <Suspense fallback={<CardSkeletonGrid count={8} ariaLabel="Loading assets" />}>
      <AssetGridView companyId={DEMO_COMPANY_ID} />
    </Suspense>
  </>
);

export default AssetsPage;


