import { Suspense } from "react";
import AssetDetailsView from "components/AssetDetailsView";
import CardSkeletonGrid from "components/CardSkeletonGrid";
import HeaderSkeleton from "components/HeaderSkeleton";

type AssetDetailPageProps = Readonly<{
  params: Promise<{ id: string }>;
}>;

const AssetDetailPage = ({ params }: AssetDetailPageProps) => (
  <Suspense
    fallback={
      <>
        <HeaderSkeleton />
        <CardSkeletonGrid count={3} ariaLabel="Loading compliance records" />
      </>
    }
  >
    <AssetDetailsView params={params} />
  </Suspense>
);

export default AssetDetailPage;
