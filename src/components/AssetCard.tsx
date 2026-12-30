"use client";

import { useState, useTransition } from "react";
import { deleteAssetAction, restoreAssetAction } from "server/actions/assets";
import type { AssetSummary } from "types/assets";
import { getComplianceStatus } from "utils/compliance";
import { ASSET_TYPE_LABELS } from "utils/assets";
import { useToast } from "hooks/useToast";
import AssetDescription from "components/AssetDescription";
import Button from "components/Button";
import ButtonLink from "components/ButtonLink";
import ComplianceBadge from "components/ComplianceBadge";
import Dialog from "components/Dialog";

import styles from "./AssetCard.module.css";

const DEMO_COMPANY_ID = "11111111-1111-1111-1111-111111111111";

type AssetCardProps = Readonly<{
  asset: AssetSummary;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
}>;

export const AssetCard = ({
  asset,
  isSelected,
  onToggleSelect,
}: AssetCardProps) => {
  const { showToast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const complianceStatus = getComplianceStatus(
    asset.expired_docs,
    asset.expiring_soon_docs,
  );

  const handleRestore = () => {
    startTransition(async () => {
      const result = await restoreAssetAction(DEMO_COMPANY_ID, asset.id);
      showToast(
        result.status === "success" ? "success" : "error",
        result.message,
      );
    });
  };

  const handleConfirmDelete = () => {
    startTransition(async () => {
      const result = await deleteAssetAction(DEMO_COMPANY_ID, asset.id);
      setIsDeleteOpen(false);
      showToast(
        result.status === "success" ? "success" : "error",
        result.message,
      );
    });
  };

  const handleCloseDialog = () => {
    if (!isPending) {
      setIsDeleteOpen(false);
    }
  };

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
        {asset.is_active ? (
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
        ) : (
          <div className={styles.archivedActions}>
            <Button
              type="button"
              variant="secondary"
              disabled={isPending}
              onClick={handleRestore}
            >
              Restore
            </Button>
            <Button
              type="button"
              variant="secondary"
              disabled={isPending}
              onClick={() => setIsDeleteOpen(true)}
            >
              Delete
            </Button>
          </div>
        )}
        <ButtonLink
          ariaLabel={`View asset ${asset.unit_number}`}
          href={`/assets/${asset.id}`}
          variant="secondary"
        >
          View Asset
        </ButtonLink>
      </footer>

      {!asset.is_active && (
        <Dialog
          open={isDeleteOpen}
          title={`Delete ${asset.unit_number}`}
          description={`Permanently delete "${asset.unit_number}" and all of its compliance records and files? This action cannot be undone.`}
          onClose={handleCloseDialog}
          footer={
            <>
              <Button
                type="button"
                variant="secondary"
                disabled={isPending}
                onClick={handleCloseDialog}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="primary"
                disabled={isPending}
                onClick={handleConfirmDelete}
              >
                {isPending ? "Deleting..." : "Delete Forever"}
              </Button>
            </>
          }
        />
      )}
    </article>
  );
};

export default AssetCard;
