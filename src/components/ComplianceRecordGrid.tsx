"use client";

import { useOptimistic, useState, useTransition } from "react";
import {
  setAllAssetRecordsPacketInclusionAction,
  toggleRecordPacketInclusionAction,
} from "server/actions/compliance";
import type { ComplianceRecord } from "types/compliance";
import { useToast } from "hooks/useToast";
import BulkActionBar from "components/BulkActionBar";
import Button from "components/Button";
import ComplianceRecordCard from "components/ComplianceRecordCard";
import EmptyState from "components/EmptyState";
import FilterBar, { type FilterOption } from "components/FilterBar";

import styles from "./ComplianceRecordGrid.module.css";

const DEMO_COMPANY_ID = "11111111-1111-1111-1111-111111111111";

type RecordFilter = "ACTIVE" | "ARCHIVED" | "ALL";

export type ComplianceRecordWithUrl = ComplianceRecord &
  Readonly<{
    fileUrl: string | null;
  }>;

type OptimisticPacketAction =
  | {
      readonly type: "TOGGLE_ONE";
      readonly recordId: string;
      readonly value: boolean;
    }
  | { readonly type: "SET_ALL"; readonly value: boolean };

type ComplianceRecordGridProps = Readonly<{
  assetId: string;
  records: readonly ComplianceRecordWithUrl[];
}>;

const ComplianceRecordGrid = ({
  assetId,
  records,
}: ComplianceRecordGridProps) => {
  const { showToast } = useToast();
  const [filter, setFilter] = useState<RecordFilter>("ACTIVE");
  const [isPending, startTransition] = useTransition();

  const [optimisticRecords, applyOptimisticPacketChange] = useOptimistic(
    records,
    (currentRecords, action: OptimisticPacketAction) => {
      if (action.type === "SET_ALL") {
        return currentRecords.map((record) =>
          record.status === "ACTIVE"
            ? { ...record, include_in_packet: action.value }
            : record,
        );
      }

      return currentRecords.map((record) =>
        record.id === action.recordId
          ? { ...record, include_in_packet: action.value }
          : record,
      );
    },
  );

  const activeRecords = optimisticRecords.filter(
    (record) => record.status === "ACTIVE",
  );
  const archivedRecords = optimisticRecords.filter(
    (record) => record.status === "ARCHIVED",
  );

  const visibleRecords =
    filter === "ACTIVE"
      ? activeRecords
      : filter === "ARCHIVED"
        ? archivedRecords
        : optimisticRecords;

  const selectedActiveRecords = activeRecords.filter(
    (record) => record.include_in_packet,
  );

  const handleTogglePacketInclusion = (
    recordId: string,
    nextValue: boolean,
  ) => {
    startTransition(async () => {
      applyOptimisticPacketChange({
        type: "TOGGLE_ONE",
        recordId,
        value: nextValue,
      });

      const result = await toggleRecordPacketInclusionAction(
        DEMO_COMPANY_ID,
        assetId,
        recordId,
        nextValue,
      );

      if (result.status === "error") {
        showToast("error", result.message);
      }
    });
  };

  const handleSetAllPacketInclusion = (nextValue: boolean) => {
    startTransition(async () => {
      applyOptimisticPacketChange({ type: "SET_ALL", value: nextValue });

      const result = await setAllAssetRecordsPacketInclusionAction(
        DEMO_COMPANY_ID,
        assetId,
        nextValue,
      );

      if (result.status === "error") {
        showToast("error", result.message);
      }
    });
  };

  const handleExportPacket = () => {
    console.info(
      "Generating packet for record IDs:",
      selectedActiveRecords.map((record) => record.id),
    );
  };

  if (optimisticRecords.length === 0) {
    return (
      <EmptyState
        title="No compliance records yet"
        message="Add a registration, inspection, permit, or certificate to start tracking compliance."
      />
    );
  }

  const filterOptions: readonly FilterOption<RecordFilter>[] = [
    { id: "ACTIVE", label: "Active", count: activeRecords.length },
    { id: "ARCHIVED", label: "Archived", count: archivedRecords.length },
    { id: "ALL", label: "All", count: optimisticRecords.length },
  ];

  const allActiveSelected =
    activeRecords.length > 0 &&
    selectedActiveRecords.length === activeRecords.length;

  return (
    <>
      <FilterBar
        ariaLabel="Filter compliance records by status"
        options={filterOptions}
        selected={filter}
        onSelect={setFilter}
        actions={
          activeRecords.length > 0 && !allActiveSelected ? (
            <Button
              type="button"
              variant="secondary"
              disabled={isPending}
              onClick={() => handleSetAllPacketInclusion(true)}
            >
              Select All for Packet
            </Button>
          ) : undefined
        }
      />

      {visibleRecords.length > 0 ? (
        <div className={styles.grid}>
          {visibleRecords.map((record) => (
            <ComplianceRecordCard
              key={record.id}
              assetId={assetId}
              record={record}
              fileUrl={record.fileUrl}
              isIncludedInPacket={record.include_in_packet}
              onTogglePacketInclusion={handleTogglePacketInclusion}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title={`No ${filter.toLowerCase()} records`}
          message={
            filter === "ARCHIVED"
              ? "Archived compliance documents will appear here."
              : "All compliance records for this asset are currently archived."
          }
        />
      )}

      <BulkActionBar
        selectedCount={selectedActiveRecords.length}
        totalCount={activeRecords.length}
        onSelectAll={() => handleSetAllPacketInclusion(true)}
        onClearSelection={() => handleSetAllPacketInclusion(false)}
        onExportPacket={handleExportPacket}
      />
    </>
  );
};

export default ComplianceRecordGrid;
