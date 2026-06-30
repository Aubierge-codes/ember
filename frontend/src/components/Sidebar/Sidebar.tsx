'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import styles from './Sidebar.module.css';
import {
  TrendingUpIcon, PackageIcon, UtensilsIcon, CalendarIcon,
  UsersIcon, ZapIcon, StoreIcon, ArrowRightIcon,
} from '@/components/icons';

// Square grid icon for Dashboard
function GridIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
    </svg>
  );
}

// Settings / gear icon
function SettingsIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

// User / profile icon
function UserIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

type IconComponent = React.FC<{ size?: number; color?: string }>;

interface NavItem { href: string; Icon: IconComponent; label: string; }

const adminNav: NavItem[] = [
  { href: '/admin/dashboard', Icon: GridIcon, label: 'Dashboard' },
  { href: '/admin/orders', Icon: PackageIcon, label: 'Orders' },
  { href: '/admin/menu', Icon: UtensilsIcon, label: 'Menu' },
  { href: '/admin/analytics', Icon: TrendingUpIcon, label: 'Analytics' },
  { href: '/admin/settings', Icon: SettingsIcon, label: 'Account Settings' },
];

const userNav: NavItem[] = [
  { href: '/user/dashboard', Icon: GridIcon, label: 'Dashboard' },
  { href: '/user/menu', Icon: UtensilsIcon, label: 'Menu' },
  { href: '/user/orders', Icon: PackageIcon, label: 'Orders' },
  { href: '/user/bookings', Icon: CalendarIcon, label: 'Bookings' },
  { href: '/user/profile', Icon: UserIcon, label: 'Profile' },
];

export default function Sidebar({ role }: { role: 'admin' | 'user' }) {
  const pathname = usePathname();
  const { logout, user } = useAuth();
  const nav = role === 'admin' ? adminNav : userNav;

  return (
    <aside className={styles.sidebar}>
      <div className={styles.top}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoE}>E</span>mber
        </Link>
        <div className={styles.mgmtLabel}>MANAGEMENT</div>
        <div className={styles.mgmtUser}>{user?.name || 'User'}</div>
      </div>

      <nav className={styles.nav}>
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`${styles.navItem} ${pathname === item.href ? styles.active : ''}`}
          >
            <span className={styles.icon}>
              <item.Icon size={16} />
            </span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className={styles.bottom}>
        <button className={styles.logout} onClick={logout}>
          ← Logout
        </button>
      </div>
    </aside>
  );
}