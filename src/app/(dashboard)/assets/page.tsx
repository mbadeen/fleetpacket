import { Suspense } from 'react';
import Link from 'next/link';
import AssetGrid from 'components/AssetGrid';
import { getAssetsWithComplianceSummary } from 'server/db/assets';
import styles from './page.module.css';

const DEMO_COMPANY_ID = '11111111-1111-1111-1111-111111111111';

const AssetsPage = async () => {
  const assets = await getAssetsWithComplianceSummary(DEMO_COMPANY_ID);
  
  return (
  <>
    <header className={styles.header}>
      <article>
        <h1>Assets</h1>
        <p>Manage vehicles, equipment, and compliance records</p>
      </article>
        <Link className={styles.addButton} href="/assets/add">
          + Add Asset
       </Link>
    </header>
    <Suspense fallback={<p>Loading fleet...</p>}>
      <AssetGrid assets={assets} />
  </Suspense>
  </>
)};

export default AssetsPage;
