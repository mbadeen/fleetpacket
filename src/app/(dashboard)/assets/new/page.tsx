import AssetForm from "components/AssetForm";
import ButtonLink from "components/ButtonLink";

import styles from "./page.module.css";

const DEMO_COMPANY_ID = "11111111-1111-1111-1111-111111111111";

const NewAssetPage = () => (
  <>
    <header className={styles.header}>
      <article>
        <h1>Add Asset</h1>
        <p>Register a truck, trailer, or heavy equipment unit</p>
      </article>
      <ButtonLink href="/assets" variant="secondary">
        Back to Assets
      </ButtonLink>
    </header>
    <AssetForm companyId={DEMO_COMPANY_ID} />
  </>
);

export default NewAssetPage;
