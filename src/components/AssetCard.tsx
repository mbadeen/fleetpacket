"use client";

import type { AssetSummary, AssetType } from "types/assets";
import { getComplianceStatus } from "utils/compliance";
import AssetDescription from "./AssetDescription";
import ButtonLink from "components/ButtonLink";
import ComplianceBadge from "components/ComplianceBadge";

import styles from "./AssetCard.module.css";

type AssetCardProps = Readonly<{
  asset: AssetSummary;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
}>;

const ASSET_TYPE_LABELS: Record<AssetType, string> = {
  TRUCK: "Truck",
  TRAILER: "Trailer",
  HEAVY_EQUIPMENT: "Heavy Equipment",
};

export const AssetCard = ({
  asset,
  isSelected,
  onToggleSelect,
}: AssetCardProps) => {
  const complianceStatus = getComplianceStatus(
    asset.expired_docs,
    asset.expiring_soon_docs,
  );

  return (
    <article
      className={`${styles.article} ${isSelected ? styles.selected : ""}`.trim()}
    >
      <header className={styles.header}>
        <div>
          <h2>{asset.unit_number}</h2>
          <p>{ASSET_TYPE_LABELS[asset.asset_type]}</p>
        </div>
        <ComplianceBadge status={complianceStatus} />
      </header>
      <AssetDescription asset={asset} />
      <footer className={styles.footer}>
        <label className={styles.label}>
          <input
            type="checkbox"
            className={styles.checkbox}
            checked={isSelected}
            onChange={() => onToggleSelect(asset.id)}
            aria-label={`Select unit ${asset.unit_number}`}
          />
          <span>Add to packet</span>
        </label>
        <ButtonLink
          ariaLabel={`View asset ${asset.unit_number}`}
          href={`/assets/${asset.id}`}
          variant="secondary"
        >
          View Asset
        </ButtonLink>
      </footer>
    </article>
  );
};

export default AssetCard;
