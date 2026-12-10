'use client';

import { useState } from 'react';
import Link from 'next/link';
import Hamburger from './Hamburger';
import NavigationMenu from './NavigationMenu';

import styles from './MainHeader.module.css';

const MainHeader = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className={styles.header}>
        <Link
          aria-label="Home Page Link"
          className={styles.link}
          href="/assets"
          onClick={() => setIsOpen(false)}
        >
          FleetPacket
        </Link>
        <Hamburger
          isOpen={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        />
      <NavigationMenu isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </header>
  );
};

export default MainHeader;
