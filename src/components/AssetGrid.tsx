"use client";

import { useState } from "react";
import type { AssetSummary } from "types/assets";
import AssetCard from "components/AssetCard";
import BulkActionBar from "components/BulkActionBar";
import EmptyState from "components/EmptyState";
import FilterBar, { type FilterOption } from "components/FilterBar";

import styles from "./AssetGrid.module.css";

type AssetFilter = "ACTIVE" | "ARCHIVED" | "ALL";

type AssetGridProps = Readonly<{
  assets: readonly AssetSummary[];
}>;

const AssetGrid = ({ assets }: AssetGridProps) => {
  const [filter, setFilter] = useState<AssetFilter>("ACTIVE");
  const [selectedIds, setSelectedIds] = useState<readonly string[]>([]);

  const activeAssets = assets.filter((asset) => asset.is_active);
  const archivedAssets = assets.filter((asset) => !asset.is_active);

  const visibleAssets =
    filter === "ACTIVE"
      ? activeAssets
      : filter === "ARCHIVED"
        ? archivedAssets
        : assets;

  const activeSelectedIds = selectedIds.filter((id) =>
    activeAssets.some((asset) => asset.id === id),
  );

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const clearSelection = () => setSelectedIds([]);

  const selectAll = () =>
    setSelectedIds(activeAssets.map((asset) => asset.id));

  const exportPacket = () =>
    console.info("Generating packet for asset IDs:", activeSelectedIds);

  if (assets.length === 0) {
    return (
      <EmptyState
        title="No equipment added yet"
        message="Add your first truck, trailer, or heavy machine to start tracking compliance."
      />
    );
  }

  const filterOptions: readonly FilterOption<AssetFilter>[] = [
    { id: "ACTIVE", label: "Active", count: activeAssets.length },
    { id: "ARCHIVED", label: "Archived", count: archivedAssets.length },
    { id: "ALL", label: "All", count: assets.length },
  ];

  return (
    <>
      <FilterBar
        ariaLabel="Filter assets by status"
        options={filterOptions}
        selected={filter}
        onSelect={setFilter}
      />

      {visibleAssets.length > 0 ? (
        <section className={styles.section}>
          {visibleAssets.map((asset) => (
            <AssetCard
              asset={asset}
              isSelected={activeSelectedIds.includes(asset.id)}
              key={asset.id}
              onToggleSelect={toggleSelect}
            />
          ))}
        </section>
      ) : (
        <EmptyState
          title={`No ${filter.toLowerCase()} assets`}
          message={
            filter === "ARCHIVED"
              ? "Archived vehicles and equipment will appear here."
              : "All assets are currently archived."
          }
        />
      )}

      <BulkActionBar
        selectedCount={activeSelectedIds.length}
        totalCount={activeAssets.length}
        onSelectAll={selectAll}
        onClearSelection={clearSelection}
        onExportPacket={exportPacket}
      />
    </>
  );
};

export default AssetGrid;
