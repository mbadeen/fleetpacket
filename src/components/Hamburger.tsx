import styles from './Hamburger.module.css';

type HamburgerProps = Readonly<{
  isOpen: boolean;
  onClick: () => void;
}>;

const Hamburger = ({ isOpen, onClick }: HamburgerProps) => (
  <button
    aria-expanded={isOpen}
    aria-label="Navigation Menu"
    className={styles.button}
    onClick={onClick}
    type="button"
  >
    <span className={`${styles.span} ${isOpen ? styles.topOpen : styles.topClose}`} />
    <span className={`${styles.span} ${isOpen ? styles.middleOpen : styles.middleClose}`} />
    <span className={`${styles.span} ${isOpen ? styles.bottomOpen : styles.bottomClose}`} />
  </button>
);

export default Hamburger;
