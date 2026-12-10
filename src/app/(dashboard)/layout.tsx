import MainHeader from 'components/MainHeader';

import styles from './layout.module.css';

type DashboardLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

const DashboardLayout = ({ children }: DashboardLayoutProps) => (
  <>
    <MainHeader />
    <main className={styles.main}>{children}</main>
  </>
);

export default DashboardLayout;
