'use client';
import { useState, useEffect } from 'react';
import { analyticsApi } from '@/lib/api';
import styles from './page.module.css';

interface RevenuePoint { date: string; revenue: number; }

const MOCK_REVENUE: RevenuePoint[] = Array.from({ length: 30 }, (_, i) => {
  const d = new Date(); d.setDate(d.getDate() - (29 - i));
  return { date: d.toISOString().split('T')[0], revenue: Math.round((800 + Math.random() * 2400) * 100) / 100 };
});

const TOP_ITEMS = [
  { name: 'Wagyu Burger',       orders: 248, revenue: 5952,  pct: 92 },
  { name: 'Truffle Pizza',      orders: 196, revenue: 4312,  pct: 74 },
  { name: 'Prime Cut Steak',    orders: 134, revenue: 6030,  pct: 62 },
  { name: 'Smoked Negroni',     orders: 312, revenue: 4992,  pct: 88 },
  { name: 'Dark Choc Mousse',   orders: 204, revenue: 2040,  pct: 68 },
];

export default function AdminAnalyticsPage() {
  const [period, setPeriod] = useState<'7d' | '30d' | '90d'>('30d');
  const [stats, setStats] = useState({ totalRevenue: 48320, totalOrders: 1243, delivered: 980, pending: 47, activeRestaurants: 87, newUsers: 312 });
  const [revenue, setRevenue] = useState<RevenuePoint[]>(MOCK_REVENUE);

  useEffect(() => {
    analyticsApi.dashboard().then(({ data }) => setStats(data)).catch(() => {});
    analyticsApi.revenue(period).then(({ data }) => { if (data?.length) setRevenue(data); }).catch(() => {});
  }, [period]);

  const sliced = period === '7d' ? revenue.slice(-7) : period === '30d' ? revenue.slice(-30) : revenue;
  const maxVal = Math.max(...sliced.map(r => r.revenue));
  const totalPeriod = sliced.reduce((s, r) => s + r.revenue, 0);
  const avgPerDay = totalPeriod / sliced.length;

  return (
    <div className={styles.page}>
      {/* HEADER */}
      <div className={styles.header}>
        <div>
          <h1>Analytics</h1>
          <p>Performance overview for your platform</p>
        </div>
        <div className={styles.periodTabs}>
          {(['7d', '30d', '90d'] as const).map(p => (
            <button key={p} className={`${styles.periodBtn} ${period === p ? styles.periodActive : ''}`} onClick={() => setPeriod(p)}>
              {p === '7d' ? '7 Days' : p === '30d' ? '30 Days' : '90 Days'}
            </button>
          ))}
        </div>
      </div>

      {/* KPI CARDS */}
      <div className={styles.kpiGrid}>
        {[
          { label: 'Total Revenue',        value: `$${stats.totalRevenue.toLocaleString()}`, icon: '💰', delta: '+12.4%', up: true  },
          { label: 'Total Orders',         value: stats.totalOrders.toLocaleString(),         icon: '📦', delta: '+8.1%',  up: true  },
          { label: 'Delivered',            value: stats.delivered.toLocaleString(),           icon: '✅', delta: '+5.3%',  up: true  },
          { label: 'Active Restaurants',   value: stats.activeRestaurants.toString(),         icon: '🏪', delta: '+3',     up: true  },
          { label: 'New Users',            value: stats.newUsers.toString(),                  icon: '👥', delta: '+24',    up: true  },
          { label: 'Pending Orders',       value: stats.pending.toString(),                   icon: '⏳', delta: '-6',     up: false },
        ].map(k => (
          <div key={k.label} className={styles.kpiCard}>
            <div className={styles.kpiTop}>
              <div className={styles.kpiIcon}>{k.icon}</div>
              <span className={`${styles.delta} ${k.up ? styles.deltaUp : styles.deltaDown}`}>{k.delta}</span>
            </div>
            <div className={styles.kpiValue}>{k.value}</div>
            <div className={styles.kpiLabel}>{k.label}</div>
          </div>
        ))}
      </div>

      {/* REVENUE CHART */}
      <div className={styles.chartCard}>
        <div className={styles.chartHeader}>
          <div>
            <h2>Revenue Over Time</h2>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
              ${totalPeriod.toLocaleString(undefined, { maximumFractionDigits: 0 })} total · ${avgPerDay.toFixed(0)}/day avg
            </p>
          </div>
        </div>
        <div className={styles.chart}>
          <div className={styles.chartBars}>
            {sliced.map((r, i) => (
              <div key={i} className={styles.barWrap} title={`${r.date}: $${r.revenue}`}>
                <div
                  className={styles.bar}
                  style={{ height: `${Math.round((r.revenue / maxVal) * 100)}%` }}
                />
              </div>
            ))}
          </div>
          <div className={styles.chartAxis}>
            <span>${Math.round(maxVal).toLocaleString()}</span>
            <span>${Math.round(maxVal / 2).toLocaleString()}</span>
            <span>$0</span>
          </div>
        </div>
        <div className={styles.chartFooter}>
          <span>{sliced[0]?.date}</span>
          <span>{sliced[Math.floor(sliced.length / 2)]?.date}</span>
          <span>{sliced[sliced.length - 1]?.date}</span>
        </div>
      </div>

      {/* BOTTOM GRID */}
      <div className={styles.bottomGrid}>
        {/* TOP ITEMS */}
        <div className={styles.tableCard}>
          <h2>Top Performing Items</h2>
          <div className={styles.topItems}>
            {TOP_ITEMS.map((item, i) => (
              <div key={item.name} className={styles.topItem}>
                <span className={styles.rank}>#{i + 1}</span>
                <div className={styles.topItemInfo}>
                  <div className={styles.topItemName}>{item.name}</div>
                  <div className={styles.topItemBar}>
                    <div className={styles.topItemFill} style={{ width: `${item.pct}%` }} />
                  </div>
                </div>
                <div className={styles.topItemStats}>
                  <span>{item.orders} orders</span>
                  <span className={styles.accentTxt}>${item.revenue.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ORDER BREAKDOWN */}
        <div className={styles.tableCard}>
          <h2>Order Breakdown</h2>
          <div className={styles.donutWrap}>
            <div className={styles.donut}>
              <div className={styles.donutCenter}>
                <span className={styles.donutNum}>{stats.totalOrders}</span>
                <span className={styles.donutLabel}>Total</span>
              </div>
            </div>
            <div className={styles.legend}>
              {[
                { label: 'Delivered',  value: stats.delivered, color: '#22c55e' },
                { label: 'Pending',    value: stats.pending,   color: '#f59e0b' },
                { label: 'Cancelled',  value: Math.round(stats.totalOrders * 0.05), color: '#ef4444' },
                { label: 'Other',      value: stats.totalOrders - stats.delivered - stats.pending - Math.round(stats.totalOrders * 0.05), color: '#94a3b8' },
              ].map(l => (
                <div key={l.label} className={styles.legendItem}>
                  <span className={styles.legendDot} style={{ background: l.color }} />
                  <span className={styles.legendLabel}>{l.label}</span>
                  <span className={styles.legendVal}>{l.value}</span>
                  <span className={styles.legendPct}>{Math.round((l.value / stats.totalOrders) * 100)}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}