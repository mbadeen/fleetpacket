"use client";

import type { ReactNode } from "react";
import Button from "components/Button";
import styles from "./FilterBar.module.css";

export type FilterOption<T extends string> = Readonly<{
  id: T;
  label: string;
  count?: number;
}>;

type FilterBarProps<T extends string> = Readonly<{
  ariaLabel: string;
  options: readonly FilterOption<T>[];
  selected: T;
  onSelect: (id: T) => void;
  actions?: ReactNode;
}>;

const FilterBar = <T extends string>({
  ariaLabel,
  options,
  selected,
  onSelect,
  actions,
}: FilterBarProps<T>) => (
  <div className={styles.toolbar}>
    <div className={styles.filterGroup} role="group" aria-label={ariaLabel}>
      {options.map(({ id, label, count }) => {
        const isSelected = selected === id;
        return (
          <Button
            key={id}
            type="button"
            variant={isSelected ? "primary" : "secondary"}
            aria-pressed={isSelected}
            onClick={() => onSelect(id)}
          >
            {count !== undefined ? `${label} (${count})` : label}
          </Button>
        );
      })}
    </div>
    {actions && <div className={styles.actions}>{actions}</div>}
  </div>
);

export default FilterBar;
