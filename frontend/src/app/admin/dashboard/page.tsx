'use client';
import { useEffect, useState } from 'react';
import { analyticsApi, orderApi } from '@/lib/api';
import styles from './page.module.css';
import {
  DollarIcon, PackageIcon, UsersIcon, ZapIcon,
} from '@/components/icons';

interface Stats {
  totalRevenue: number;
  totalOrders: number;
  avgPrepTime: number;
  newUsers: number;
}

const MOCK_STATS: Stats = {
  totalRevenue: 4290.5,
  totalOrders: 128,
  avgPrepTime: 14.2,
  newUsers: 312,
};

const MOCK_ORDERS = [
  { id: '#ORD-9023', items: '2x Burger, 1x Fries', status: 'preparing', timeLeft: '04:22', delayed: false },
  { id: '#ORD-9024', items: '1x Margherita Pizza',  status: 'kitchen',   timeLeft: '12:05', delayed: false },
  { id: '#ORD-9025', items: '3x Tacos, 2x Soda',   status: 'delayed',   timeLeft: '-02:45', delayed: true },
  { id: '#ORD-9026', items: '1x Ribeye Steak',      status: 'ready',     timeLeft: 'PICKUP', delayed: false },
];

const MOCK_ACTIVITY = [
  { icon: 'alert',  text: 'Inventory alert: Flour levels below 15% threshold.', time: '2 minutes ago' },
  { icon: 'check',  text: 'Table 12 cleared — session revenue: $84.20.', time: '15 minutes ago' },
  { icon: 'edit',   text: "Spicy Tuna Roll price updated to $18.50.", time: '45 minutes ago' },
  { icon: 'star',   text: '5-star review received from James W.', time: '1 hour ago' },
  { icon: 'refund', text: 'Refund issued for #ORD-8991 — $22.00.', time: '2 hours ago' },
];

const MOCK_INVENTORY = [
  { name: 'All-Purpose Flour',     status: 'out' },
  { name: 'Grade A Eggs',          status: 'low' },
  { name: 'Extra Virgin Olive Oil', status: 'in' },
  { name: 'Parmesan Cheese',       status: 'low' },
  { name: 'Roma Tomatoes',         status: 'in' },
];

const MOCK_GOALS = [
  { name: 'Revenue target ($30k)',    pct: 75 },
  { name: 'Orders completed (900)',   pct: 62 },
  { name: 'New customers (500)',      pct: 88 },
  { name: 'Avg. rating (4.8)',        pct: 91 },
];

/* ── small helpers ─────────────────────────────────────────── */

function ActivityIcon({ type }: { type: string }) {
  const map: Record<string, { bg: string; color: string; path: string }> = {
    alert:  { bg: 'var(--color-background-danger)',  color: 'var(--color-text-danger)',  path: 'M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z' },
    check:  { bg: 'var(--color-background-success)', color: 'var(--color-text-success)', path: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
    edit:   { bg: 'var(--color-background-info)',    color: 'var(--color-text-info)',    path: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z' },
    star:   { bg: 'var(--color-background-warning)', color: 'var(--color-text-warning)', path: 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z' },
    refund: { bg: 'var(--color-background-danger)',  color: 'var(--color-text-danger)',  path: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z' },
  };
  const c = map[type] ?? map.alert;
  return (
    <div className={styles.activityIcon} style={{ background: c.bg }}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={c.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d={c.path} />
      </svg>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const cls: Record<string, string> = {
    preparing: styles.sPreparing,
    kitchen:   styles.sKitchen,
    delayed:   styles.sDelayed,
    ready:     styles.sReady,
  };
  const label: Record<string, string> = {
    preparing: 'Preparing',
    kitchen:   'Kitchen',
    delayed:   'Delayed',
    ready:     'Ready',
  };
  return (
    <span className={`${styles.statusBadge} ${cls[status] ?? styles.sPreparing}`}>
      {label[status] ?? status}
    </span>
  );
}

function InvBadge({ status }: { status: string }) {
  const cls: Record<string, string> = { out: styles.ibOut, low: styles.ibLow, in: styles.ibIn };
  const label: Record<string, string> = { out: 'Out of stock', low: 'Low stock', in: 'In stock' };
  return <span className={`${styles.invBadge} ${cls[status]}`}>{label[status]}</span>;
}

/* ── page ──────────────────────────────────────────────────── */

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>(MOCK_STATS);
  const [orders, setOrders] = useState(MOCK_ORDERS);

  useEffect(() => {
    analyticsApi.dashboard().then(({ data }) => {
      setStats({
        totalRevenue: data.totalRevenue ?? 0,
        totalOrders:  data.totalOrders  ?? 0,
        avgPrepTime:  data.delivered > 0 ? 14.2 : 0,
        newUsers:     data.newUsers     ?? 0,
      });
    }).catch(() => {});

    orderApi.list({ limit: 10 }).then(({ data }) => {
      const list = data?.items;
      if (Array.isArray(list) && list.length) {
        const statusMap: Record<string, string> = {
          pending: 'kitchen', confirmed: 'kitchen', preparing: 'preparing',
          ready: 'ready', delivered: 'ready', cancelled: 'delayed',
        };
        setOrders(list.map((o: Record<string, unknown>) => {
          const rawStatus = o.status as string;
          const mapped = statusMap[rawStatus] || 'preparing';
          return {
            id:       `#ORD-${String(o.id || o._id).slice(-4).toUpperCase()}`,
            items:    (o.itemsSummary as string) || '—',
            status:   mapped,
            timeLeft: (o.time as string) || '—',
            delayed:  mapped === 'delayed',
          };
        }));
      }
    }).catch(() => {});
  }, []);

  const activeCount  = orders.filter(o => !o.delayed).length;
  const delayedCount = orders.filter(o => o.delayed).length;

  const statCards = [
    {
      label: "Today's orders",
      value: stats.totalOrders.toString(),
      delta: '+12%',
      positive: true,
      sub: 'vs yesterday',
      Icon: PackageIcon,
    },
    {
      label: 'Total revenue',
      value: `$${stats.totalRevenue.toLocaleString('en', { minimumFractionDigits: 2 })}`,
      delta: '+8.4%',
      positive: true,
      sub: 'vs yesterday',
      Icon: DollarIcon,
    },
    {
      label: 'Avg. prep time',
      value: `${stats.avgPrepTime}m`,
      delta: '-2.1m',
      positive: true,   // faster is positive
      sub: 'vs last week',
      Icon: ZapIcon,
    },
    {
      label: 'New users',
      value: stats.newUsers.toString(),
      delta: '+5.2%',
      positive: true,
      sub: 'this month',
      Icon: UsersIcon,
    },
  ];

  return (
    <div className={styles.page}>

      {/* HEADER */}
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Dashboard Overview</h1>
          <p className={styles.pageSubtitle}>Real-time performance for Kitchen A-1</p>
        </div>
        <button className="btn btn-primary">+ New Order</button>
      </div>

      {/* STAT CARDS */}
      <div className={styles.statsGrid}>
        {statCards.map(s => (
          <div key={s.label} className={styles.statCard}>
            <div className={styles.statTop}>
              <span className={styles.statLabel}>{s.label}</span>
              <s.Icon size={20} className={styles.statIcon} />
            </div>
            <div className={styles.statValue}>{s.value}</div>
            <div className={styles.statBottom}>
              <span className={styles.statSub}>{s.sub}</span>
              <span className={s.positive ? styles.deltaPos : styles.deltaNeg}>{s.delta}</span>
            </div>
          </div>
        ))}
      </div>

      {/* MAIN ROW — Live Orders + Recent Activity */}
      <div className={styles.mainRow}>

        {/* LIVE ORDERS */}
        <div className={styles.card}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.cardTitle}>Live Orders</h2>
            <div className={styles.pills}>
              <span className={styles.pillWarn}>{activeCount} Active</span>
              <span className={styles.pillDanger}>{delayedCount} Delayed</span>
            </div>
          </div>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Order</th>
                <th>Items</th>
                <th>Status</th>
                <th>Time left</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id}>
                  <td className={styles.orderId}>{o.id}</td>
                  <td className={styles.orderItems}>{o.items}</td>
                  <td><StatusBadge status={o.status} /></td>
                  <td className={o.delayed ? styles.timeDelay : o.status === 'ready' ? styles.timeReady : styles.timeNormal}>
                    {o.timeLeft}
                  </td>
                  <td><button className={styles.viewBtn}>View</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className={styles.tableFooter}>
            <a href="/admin/orders" className={styles.viewAllLink}>
              View all active orders ({activeCount + delayedCount}) →
            </a>
          </div>
        </div>

        {/* RECENT ACTIVITY */}
        <div className={styles.card}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.cardTitle}>Recent Activity</h2>
          </div>
          <div className={styles.activityList}>
            {MOCK_ACTIVITY.map((a, i) => (
              <div key={i} className={styles.activityItem}>
                <ActivityIcon type={a.icon} />
                <div>
                  <p className={styles.activityText}>{a.text}</p>
                  <span className={styles.activityTime}>{a.time}</span>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.sparklineWrap}>
            <p className={styles.sparklineLabel}>Revenue trend today</p>
            <svg viewBox="0 0 280 50" width="100%" height="50" preserveAspectRatio="none">
              <polyline
                points="0,40 28,34 56,37 84,24 112,28 140,15 168,21 196,10 224,16 252,6 280,12"
                fill="none" stroke="var(--ember-orange)" strokeWidth="1.8"
                strokeLinecap="round" strokeLinejoin="round" opacity="0.7"
              />
              <polyline
                points="0,40 28,34 56,37 84,24 112,28 140,15 168,21 196,10 224,16 252,6 280,12 280,50 0,50"
                fill="var(--ember-orange)" opacity="0.08"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* BOTTOM ROW — Inventory + Goals */}
      <div className={styles.bottomRow}>

        {/* INVENTORY WATCHLIST */}
        <div className={styles.card}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.cardTitle}>Inventory Watchlist</h2>
            <a href="/admin/menu" className={styles.viewAllLink}>Full inventory →</a>
          </div>
          <div className={styles.invList}>
            {MOCK_INVENTORY.map(item => (
              <div key={item.name} className={styles.invItem}>
                <span className={styles.invName}>{item.name}</span>
                <InvBadge status={item.status} />
              </div>
            ))}
          </div>
        </div>

        {/* WEEKLY GOALS */}
        <div className={styles.card}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.cardTitle}>Weekly Goals</h2>
            <a href="/admin/analytics" className={styles.viewAllLink}>Details →</a>
          </div>
          <div className={styles.goalList}>
            {MOCK_GOALS.map(g => (
              <div key={g.name} className={styles.goalItem}>
                <div className={styles.goalMeta}>
                  <span className={styles.goalName}>{g.name}</span>
                  <span className={styles.goalPct}>{g.pct}%</span>
                </div>
                <div className={styles.progressBar}>
                  <div className={styles.progressFill} style={{ width: `${g.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}