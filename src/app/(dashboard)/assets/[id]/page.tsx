import { Suspense } from "react";
import ButtonLink from "components/ButtonLink";
import AssetDetailsView from "components/AssetDetailsView";

import styles from "components/AssetDetailsView.module.css";

type AssetDetailPageProps = Readonly<{
  params: Promise<{ id: string }>;
}>;

const AssetDetailPage = ({ params }: AssetDetailPageProps) => (
  <Suspense
    fallback={
      <header className={styles.header}>
        <p>Loading asset details...</p>
        <ButtonLink href="/assets" variant="secondary">
          Back to Assets
        </ButtonLink>
      </header>
    }
  >
    <AssetDetailsView params={params} />
  </Suspense>
);

export default AssetDetailPage;
