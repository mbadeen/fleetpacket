'use client';

import { Suspense } from 'react';
import NavigationLinks from './NavigationLinks';

import styles from './NavigationMenu.module.css';

type NavigationMenuProps = Readonly<{
  isOpen: boolean;
  onClose: () => void;
}>;

const NavigationMenu = ({ isOpen, onClose }: NavigationMenuProps) => (
  <>
    <button
      aria-hidden="true"
      className={`${styles.overlay} ${isOpen ? styles.open : styles.close}`}
      inert={!isOpen}
      onClick={onClose}
      tabIndex={-1}
      type="button"
    />
    <aside
      aria-label="Navigation Drawer"
      className={`${styles.aside} ${isOpen ? styles.open : styles.close}`}
      inert={!isOpen}
    >
      <Suspense fallback={null}>
        <NavigationLinks onLinkClick={onClose} />
      </Suspense>
    </aside>
  </>
);

export default NavigationMenu;
