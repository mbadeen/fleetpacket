"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  archiveAssetAction,
  deleteAssetAction,
  restoreAssetAction,
} from "server/actions/assets";
import { useToast } from "hooks/useToast";
import Button from "components/Button";
import ButtonLink from "components/ButtonLink";
import Dialog from "components/Dialog";

type AssetDetailsActionsProps = Readonly<{
  companyId: string;
  assetId: string;
  unitNumber: string;
  isActive: boolean;
}>;

const AssetDetailsActions = ({
  companyId,
  assetId,
  unitNumber,
  isActive,
}: AssetDetailsActionsProps) => {
  const router = useRouter();
  const { showToast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [dialogMode, setDialogMode] = useState<"archive" | "delete" | null>(
    null,
  );

  const handleCloseDialog = () => {
    if (!isPending) {
      setDialogMode(null);
    }
  };

  const handleConfirmArchive = () => {
    startTransition(async () => {
      const result = await archiveAssetAction(companyId, assetId);
      setDialogMode(null);
      if (result.status === "success") {
        showToast("success", result.message);
        router.push("/assets");
      } else {
        showToast("error", result.message);
      }
    });
  };

  const handleRestore = () => {
    startTransition(async () => {
      const result = await restoreAssetAction(companyId, assetId);
      if (result.status === "success") {
        showToast("success", result.message);
      } else {
        showToast("error", result.message);
      }
    });
  };

  const handleConfirmDelete = () => {
    startTransition(async () => {
      const result = await deleteAssetAction(companyId, assetId);
      setDialogMode(null);
      if (result.status === "success") {
        showToast("success", result.message);
        router.push("/assets");
      } else {
        showToast("error", result.message);
      }
    });
  };

  return (
    <>
      <ButtonLink href="/assets" variant="secondary">
        Back to Assets
      </ButtonLink>

      {isActive ? (
        <>
          <ButtonLink href={`/assets/${assetId}/edit`} variant="secondary">
            Edit Asset
          </ButtonLink>
          <Button
            type="button"
            variant="secondary"
            disabled={isPending}
            onClick={() => setDialogMode("archive")}
          >
            Archive
          </Button>
          <ButtonLink href={`/assets/${assetId}/records/new`} variant="primary">
            Add Record
          </ButtonLink>
        </>
      ) : (
        <>
          <Button
            type="button"
            variant="secondary"
            disabled={isPending}
            onClick={handleRestore}
          >
            {isPending ? "Restoring..." : "Restore"}
          </Button>
          <Button
            type="button"
            variant="primary"
            disabled={isPending}
            onClick={() => setDialogMode("delete")}
          >
            Delete
          </Button>
        </>
      )}

      <Dialog
        open={dialogMode === "archive"}
        title={`Archive ${unitNumber}`}
        description={`Remove "${unitNumber}" from your active fleet? Its compliance records will be preserved for audit history.`}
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
              onClick={handleConfirmArchive}
            >
              {isPending ? "Archiving..." : "Archive Asset"}
            </Button>
          </>
        }
      />

      <Dialog
        open={dialogMode === "delete"}
        title={`Delete ${unitNumber}`}
        description={`Permanently delete "${unitNumber}" and all of its compliance records and files? This action cannot be undone.`}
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
    </>
  );
};

export default AssetDetailsActions;
