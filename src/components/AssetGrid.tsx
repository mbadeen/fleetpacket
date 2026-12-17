"use client";

import { useState } from "react";
import type { AssetSummary } from "types/assets";
import AssetCard from "./AssetCard";
import BulkActionBar from "./BulkActionBar";
import EmptyState from "./EmptyState";

import styles from "./AssetGrid.module.css";

type AssetGridProps = Readonly<{
  assets: readonly AssetSummary[];
}>;

const AssetGrid = ({ assets }: AssetGridProps) => {
  const [selectedIds, setSelectedIds] = useState<readonly string[]>([]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const clearSelection = () => setSelectedIds([]);

  const selectAll = () => setSelectedIds(assets.map((asset) => asset.id));

  const exportPacket = () =>
    console.info("Generating packet for asset IDs:", selectedIds);

  return assets.length ? (
    <>
      <section className={styles.section}>
        {assets.map((asset) => (
          <AssetCard
            asset={asset}
            isSelected={selectedIds.includes(asset.id)}
            key={asset.id}
            onToggleSelect={toggleSelect}
          />
        ))}
      </section>
      <BulkActionBar
        selectedCount={selectedIds.length}
        totalCount={assets.length}
        onSelectAll={selectAll}
        onClearSelection={clearSelection}
        onExportPacket={exportPacket}
      />
    </>
  ) : (
    <EmptyState
      title="No equipment added yet"
      message="Add your first truck, trailer, or heavy machine to start tracking compliance."
    />
  );
};

export default AssetGrid;
