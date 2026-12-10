// src/app/(dashboard)/assets/page.tsx
import { Suspense } from 'react';
import { getAssetsWithComplianceSummary } from 'server/db/assets';

const DEMO_COMPANY_ID = '11111111-1111-1111-1111-111111111111';

const AssetList = async () => {
  const assets = await getAssetsWithComplianceSummary(DEMO_COMPANY_ID);
  return <pre>{JSON.stringify(assets, null, 2)}</pre>;
};

const AssetsPage = () => (
  <section>
    <h1>Fleet Assets</h1>
    <Suspense fallback={<p>Loading fleet assets...</p>}>
      <AssetList />
    </Suspense>
  </section>
);

export default AssetsPage;
