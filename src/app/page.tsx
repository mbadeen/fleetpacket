// src/app/page.tsx
import { Suspense } from 'react';
import { getAssetsWithComplianceSummary } from 'server/db/assets';

const DEMO_COMPANY_ID = '11111111-1111-1111-1111-111111111111';

const AssetList = async () => {
  const assets = await getAssetsWithComplianceSummary(DEMO_COMPANY_ID);
  return <p>{JSON.stringify(assets, null, 2)}</p>;
};

const HomePage = () => {
  return (
    <main>
      <h1>FleetPacket — Live PostgreSQL Test</h1>
      <Suspense fallback={<p>Loading fleet assets...</p>}>
        <AssetList />
      </Suspense>
    </main>
  );
};

export default HomePage;
