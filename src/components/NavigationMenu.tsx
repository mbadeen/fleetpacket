'use client';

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
      onClick={onClose}
      tabIndex={-1}
      type="button"
    />
    <aside
      aria-hidden={!isOpen}
      aria-label="Navigation Drawer"
      className={`${styles.aside} ${isOpen ? styles.open : styles.close}`}
    >
      <NavigationLinks onLinkClick={onClose} />
    </aside>
  </>
);

export default NavigationMenu;

