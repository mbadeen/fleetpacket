import Link from 'next/link';
import { usePathname } from 'next/navigation';

import styles from './NavigationLinks.module.css';

type NavItem = Readonly<{
  href: string;
  label: string;
}>;

const NAV_ITEMS: readonly NavItem[] = [
  { href: '/assets', label: 'Fleet Assets' },
  { href: '/vault', label: 'Company Vault' },
  { href: '/shares', label: 'Audit Shares' },
  { href: '/team', label: 'Team & Settings' },
];

type NavigationLinksProps = Readonly<{
  onLinkClick: () => void;
}>;

const NavigationLinks = ({ onLinkClick }: NavigationLinksProps) => {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary Navigation" className={styles.nav}>
      {NAV_ITEMS.map(({href, label}) => {
        const isActive =
          pathname === href || pathname.startsWith(`${href}/`);

        return (
          <Link
            aria-current={isActive ? 'page' : undefined}
            className={`${styles.link} ${isActive ? styles.linkActive : ''}`}
            href={href}
            key={href}
            onClick={onLinkClick}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
};

export default NavigationLinks;
