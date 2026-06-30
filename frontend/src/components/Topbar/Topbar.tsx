'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import styles from './Topbar.module.css';

export default function Topbar({ title }: { title?: string }) {
  const { theme, toggle } = useTheme();
  const { user } = useAuth();
  const [search, setSearch] = useState('');

  return (
    <header className={styles.topbar}>
      <div className={styles.left}>
        {title && <span className={styles.pageTitle}>{title}</span>}
        <div className={styles.searchBox}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            className={styles.searchInput}
            placeholder="Search dishes & kitchens…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className={styles.right}>
        <button className={styles.iconBtn} onClick={toggle} title="Toggle theme">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
        <button className={styles.iconBtn} title="Notifications">🔔</button>
        <Link href={user?.role === 'admin' ? '/admin/dashboard' : '/user/orders'} className={styles.iconBtn}>🛒</Link>
        <Link href="/user/profile" className={styles.avatar}>
          <span>{user?.name?.[0] || 'U'}</span>
        </Link>
      </div>
    </header>
  );
}
