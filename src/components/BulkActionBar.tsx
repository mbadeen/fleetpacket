import { useState } from "react";
import Button from "components/Button";

import styles from "./BulkActionBar.module.css";

type BulkActionBarProps = Readonly<{
  selectedCount: number;
  totalCount: number;
  onSelectAll: () => void;
  onClearSelection: () => void;
  onExportPacket: () => void;
}>;

const BulkActionBar = ({
  selectedCount,
  totalCount,
  onSelectAll,
  onClearSelection,
  onExportPacket,
}: BulkActionBarProps) => {
  const [lastSelectedCount, setLastSelectedCount] = useState(selectedCount);

  if (selectedCount > 0 && selectedCount !== lastSelectedCount) {
    setLastSelectedCount(selectedCount);
  }

  const displayCount = selectedCount > 0 ? selectedCount : lastSelectedCount;

  return (
    <section
      aria-label="Bulk asset actions"
      className={
        selectedCount > 0 ? `${styles.section} ${styles.open}` : styles.section
      }
      inert={selectedCount === 0}
    >
      <div className={styles.summary}>
        <p>
          {displayCount} of {totalCount} selected
        </p>
        {displayCount > 0 && displayCount < totalCount && (
          <Button variant="secondary" onClick={onSelectAll}>
            Select all
          </Button>
        )}
        <Button variant="secondary" onClick={onClearSelection}>
          Clear
        </Button>
      </div>
      <Button variant="primary" onClick={onExportPacket}>
        Generate Packet
      </Button>
    </section>
  );
};

export default BulkActionBar;

