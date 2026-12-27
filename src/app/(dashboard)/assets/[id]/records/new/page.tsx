import { Suspense } from "react";
import AddComplianceRecordForm from "components/AddComplianceRecordForm";
import ButtonLink from "components/ButtonLink";
import FormSkeleton from "components/FormSkeleton";
import HeaderSkeleton from "components/HeaderSkeleton";

import styles from "../../../new/page.module.css";

const DEMO_COMPANY_ID = "11111111-1111-1111-1111-111111111111";

type NewComplianceRecordPageProps = Readonly<{
  params: Promise<{ readonly id: string }>;
}>;

const NewComplianceRecordSection = async ({
  params,
}: NewComplianceRecordPageProps) => {
  const { id } = await params;

  return (
    <>
      <header className={styles.header}>
        <article>
          <h1>Add Compliance Record</h1>
          <p>Log a registration, inspection, permit, or certificate</p>
        </article>
        <ButtonLink href={`/assets/${id}`} variant="secondary">
          Back to Asset
        </ButtonLink>
      </header>
      <AddComplianceRecordForm companyId={DEMO_COMPANY_ID} assetId={id} />
    </>
  );
};

const NewComplianceRecordPage = ({
  params,
}: NewComplianceRecordPageProps) => (
  <Suspense
    fallback={
      <>
        <HeaderSkeleton />
        <FormSkeleton fieldCount={4} />
      </>
    }
  >
    <NewComplianceRecordSection params={params} />
  </Suspense>
);

export default NewComplianceRecordPage;
