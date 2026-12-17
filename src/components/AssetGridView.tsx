import AssetGrid from "./AssetGrid";
import { getAssetsWithComplianceSummary } from "server/db/assets";

type AssetGridViewProps = Readonly<{
  companyId: string;
}>;

const AssetGridView = async ({ companyId }: AssetGridViewProps) => {
  const assets = await getAssetsWithComplianceSummary(companyId);

  return <AssetGrid assets={assets} />;
};

export default AssetGridView;
