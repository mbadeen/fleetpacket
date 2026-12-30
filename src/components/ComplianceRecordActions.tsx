"use client";

import { useState, useTransition } from "react";
import {
  archiveComplianceRecordAction,
  deleteComplianceRecordAction,
  restoreComplianceRecordAction,
} from "server/actions/compliance";
import { useToast } from "hooks/useToast";
import Button from "components/Button";
import ButtonLink from "components/ButtonLink";
import Dialog from "components/Dialog";

type ComplianceRecordActionsProps = Readonly<{
  companyId: string;
  assetId: string;
  recordId: string;
  recordTitle: string;
  isArchived: boolean;
}>;

const ComplianceRecordActions = ({
  companyId,
  assetId,
  recordId,
  recordTitle,
  isArchived,
}: ComplianceRecordActionsProps) => {
  const { showToast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const handleArchive = () => {
    startTransition(async () => {
      const result = await archiveComplianceRecordAction(
        companyId,
        assetId,
        recordId,
      );
      showToast(
        result.status === "success" ? "success" : "error",
        result.message,
      );
    });
  };

  const handleRestore = () => {
    startTransition(async () => {
      const result = await restoreComplianceRecordAction(
        companyId,
        assetId,
        recordId,
      );
      showToast(
        result.status === "success" ? "success" : "error",
        result.message,
      );
    });
  };

  const handleConfirmDelete = () => {
    startTransition(async () => {
      const result = await deleteComplianceRecordAction(
        companyId,
        assetId,
        recordId,
      );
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

  if (isArchived) {
    return (
      <>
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
        <Dialog
          open={isDeleteOpen}
          title="Delete Compliance Record"
          description={`Permanently delete "${recordTitle}"? This action cannot be undone.`}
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
                {isPending ? "Deleting..." : "Delete"}
              </Button>
            </>
          }
        />
      </>
    );
  }

  return (
    <>
      <ButtonLink
        href={`/assets/${assetId}/records/${recordId}/edit`}
        variant="secondary"
      >
        Edit
      </ButtonLink>
      <Button
        type="button"
        variant="secondary"
        disabled={isPending}
        onClick={handleArchive}
      >
        Archive
      </Button>
    </>
  );
};

export default ComplianceRecordActions;
