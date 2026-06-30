import Sidebar from '@/components/Sidebar/Sidebar';
import Topbar from '@/components/Topbar/Topbar';
import AdminGuard from '@/components/AdminGuard';
import styles from './layout.module.css';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminGuard>
      <div className={styles.shell}>
        <Sidebar role="admin" />
        <div className={styles.main}>
          <Topbar />
          <div className={styles.content}>{children}</div>
        </div>
      </div>
    </AdminGuard>
  );
}
