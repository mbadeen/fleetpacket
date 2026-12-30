import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getEditableAssetById } from "server/db/assets";
import AssetForm from "components/AssetForm";
import ButtonLink from "components/ButtonLink";
import FormSkeleton from "components/FormSkeleton";
import HeaderSkeleton from "components/HeaderSkeleton";

import styles from "../../new/page.module.css";

const DEMO_COMPANY_ID = "11111111-1111-1111-1111-111111111111";

type EditAssetPageProps = Readonly<{
  params: Promise<{ readonly id: string }>;
}>;

const EditAssetSection = async ({ params }: EditAssetPageProps) => {
  const { id } = await params;
  const asset = await getEditableAssetById(DEMO_COMPANY_ID, id);

  if (!asset) {
    notFound();
  }

  return (
    <>
      <header className={styles.header}>
        <article>
          <h1>Edit {asset.unit_number}</h1>
          <p>Update vehicle details, registration, or operating profile</p>
        </article>
        <ButtonLink href={`/assets/${id}`} variant="secondary">
          Back to Asset
        </ButtonLink>
      </header>
      <AssetForm companyId={DEMO_COMPANY_ID} asset={asset} />
    </>
  );
};

const EditAssetPage = ({ params }: EditAssetPageProps) => (
  <Suspense
    fallback={
      <>
        <HeaderSkeleton />
        <FormSkeleton fieldCount={8} />
      </>
    }
  >
    <EditAssetSection params={params} />
  </Suspense>
);

export default EditAssetPage;
