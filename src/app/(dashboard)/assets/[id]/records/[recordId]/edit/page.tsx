import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getComplianceRecordById } from "server/db/compliance";
import ButtonLink from "components/ButtonLink";
import ComplianceRecordForm from "components/ComplianceRecordForm";
import FormSkeleton from "components/FormSkeleton";
import HeaderSkeleton from "components/HeaderSkeleton";

import styles from "../../../../new/page.module.css";

const DEMO_COMPANY_ID = "11111111-1111-1111-1111-111111111111";

type EditComplianceRecordPageProps = Readonly<{
  params: Promise<{ readonly id: string; readonly recordId: string }>;
}>;

const EditComplianceRecordSection = async ({
  params,
}: EditComplianceRecordPageProps) => {
  const { id, recordId } = await params;
  const record = await getComplianceRecordById(DEMO_COMPANY_ID, id, recordId);

  if (!record) {
    notFound();
  }

  return (
    <>
      <header className={styles.header}>
        <article>
          <h1>Edit Compliance Record</h1>
          <p>{record.title}</p>
        </article>
        <ButtonLink href={`/assets/${id}`} variant="secondary">
          Back to Asset
        </ButtonLink>
      </header>
      <ComplianceRecordForm
        companyId={DEMO_COMPANY_ID}
        assetId={id}
        record={record}
      />
    </>
  );
};

const EditComplianceRecordPage = ({
  params,
}: EditComplianceRecordPageProps) => (
  <Suspense
    fallback={
      <>
        <HeaderSkeleton />
        <FormSkeleton fieldCount={4} />
      </>
    }
  >
    <EditComplianceRecordSection params={params} />
  </Suspense>
);

export default EditComplianceRecordPage;
