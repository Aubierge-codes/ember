'use client';
/**
 * ember/frontend/src/app/admin/orders/page.tsx
 *
 * What's new vs original:
 *  - Loads real orders from API on mount (no mock fallback)
 *  - SSE listener: order status changes from ANY source update the table live
 *  - Polling fallback every 15 s (in case SSE drops)
 *  - Status advance calls the real API then patches local state
 *  - "Last refreshed" timestamp so admin knows data is fresh
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { orderApi, sseApi } from '@/lib/api';
import styles from './page.module.css';

type Status = 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled';

interface Order {
  _id: string;
  userId: string;
  items: { name: string; price: number; qty: number }[];
  subtotal: number;
  total: number;
  status: Status;
  type: 'delivery' | 'pickup';
  specialInstructions?: string;
  createdAt: string;
}

const STATUS_CONFIG: Record<Status, { color: string; bg: string; next?: Status; label: string }> = {
  pending:   { color: '#f59e0b', bg: 'rgba(245,158,11,0.12)',  next: 'confirmed',  label: 'Pending' },
  confirmed: { color: '#3b82f6', bg: 'rgba(59,130,246,0.12)',  next: 'preparing',  label: 'Confirmed' },
  preparing: { color: '#8b5cf6', bg: 'rgba(139,92,246,0.12)',  next: 'ready',      label: 'Preparing' },
  ready:     { color: '#06b6d4', bg: 'rgba(6,182,212,0.12)',   next: 'delivered',  label: 'Ready' },
  delivered: { color: '#22c55e', bg: 'rgba(34,197,94,0.12)',   label: 'Delivered' },
  cancelled: { color: '#ef4444', bg: 'rgba(239,68,68,0.12)',   label: 'Cancelled' },
};

function upsertOrder(list: Order[], incoming: Order): Order[] {
  const exists = list.find(o => o._id === incoming._id);
  if (exists) return list.map(o => o._id === incoming._id ? incoming : o);
  return [incoming, ...list];
}

export default function AdminOrdersPage() {
  const [orders, setOrders]   = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter]   = useState<'all' | Status>('all');
  const [search, setSearch]   = useState('');
  const [updating, setUpdating] = useState<string | null>(null);
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // ── Load all orders ────────────────────────────────
  const loadOrders = useCallback(async () => {
    try {
      const { data } = await orderApi.list({ limit: 100 });
      const list: Order[] = data?.items ?? (Array.isArray(data) ? data : []);
      setOrders(list);
      setLastRefresh(new Date());
    } catch {
      /* silent — keep stale data */
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOrders();

    // SSE: live order events
    const closeSSE = sseApi.subscribe('orders', (event) => {
      try {
        const incoming: Order = JSON.parse(
          typeof event.data === 'string' ? event.data : JSON.stringify(event.data),
        );
        setOrders(prev => upsertOrder(prev, incoming));
        setLastRefresh(new Date());
      } catch { /* ignore malformed */ }
    });

    // Polling fallback every 15 s
    pollRef.current = setInterval(loadOrders, 15_000);

    return () => {
      closeSSE();
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, [loadOrders]);

  // ── Advance order status ───────────────────────────
  const advance = async (id: string, nextStatus: Status) => {
    setUpdating(id);
    // Optimistic
    setOrders(p => p.map(o => o._id === id ? { ...o, status: nextStatus } : o));
    try {
      const { data } = await orderApi.updateStatus(id, nextStatus);
      setOrders(p => p.map(o => o._id === id ? data : o));
    } catch {
      // Revert on failure
      await loadOrders();
    } finally {
      setUpdating(null);
    }
  };

  const timeAgo = (iso: string) => {
    const mins = Math.floor((Date.now() - new Date(iso).getTime()) / 60_000);
    if (mins < 1)  return 'just now';
    if (mins < 60) return `${mins}m ago`;
    return `${Math.floor(mins / 60)}h ago`;
  };

  const filtered = orders
    .filter(o => filter === 'all' || o.status === filter)
    .filter(o => !search || o.items.some(i => i.name.toLowerCase().includes(search.toLowerCase())));

  const counts = (Object.keys(STATUS_CONFIG) as Status[]).reduce(
    (acc, s) => ({ ...acc, [s]: orders.filter(o => o.status === s).length }),
    {} as Record<string, number>,
  );

  return (
    <div className={styles.page}>

      {/* HEADER */}
      <div className={styles.header}>
        <div>
          <h1>Orders</h1>
          <p>Real-time order management</p>
        </div>
        <div className={styles.headerRight}>
          <div className={styles.liveIndicator}>
            <span className={styles.liveDot} />
            Live
          </div>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            Updated {lastRefresh.toLocaleTimeString()}
          </span>
          <button
            className="btn btn-outline"
            style={{ fontSize: 12, padding: '6px 14px' }}
            onClick={loadOrders}
          >
            ↻ Refresh
          </button>
        </div>
      </div>

      {/* STATUS PIPELINE */}
      <div className={styles.pipeline}>
        {(Object.entries(STATUS_CONFIG) as [Status, typeof STATUS_CONFIG[Status]][]).map(
          ([status, cfg]) => (
            <button
              key={status}
              className={`${styles.pipeBtn} ${filter === status ? styles.pipeBtnActive : ''}`}
              style={filter === status ? { borderColor: cfg.color, background: cfg.bg, color: cfg.color } : {}}
              onClick={() => setFilter(filter === status ? 'all' : status)}
            >
              <span className={styles.pipeCount} style={{ background: cfg.bg, color: cfg.color }}>
                {counts[status] || 0}
              </span>
              {cfg.label}
            </button>
          ),
        )}
        <button
          className={`${styles.pipeBtn} ${filter === 'all' ? styles.pipeBtnAll : ''}`}
          onClick={() => setFilter('all')}
        >
          All ({orders.length})
        </button>
      </div>

      {/* SEARCH */}
      <div className={styles.searchBar}>
        <span>🔍</span>
        <input
          className={styles.searchInput}
          placeholder="Search by item name…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* TABLE */}
      <div className={styles.tableWrap}>
        {loading ? (
          <div style={{ padding: 60, textAlign: 'center', color: 'var(--text-muted)' }}>Loading orders…</div>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Order</th>
                <th>Items</th>
                <th>Type</th>
                <th>Total</th>
                <th>Status</th>
                <th>Time</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(o => {
                const cfg = STATUS_CONFIG[o.status];
                const nextStatus = cfg.next;
                return (
                  <tr key={o._id} className={styles.row}>
                    <td>
                      <div className={styles.orderId}>#{o._id.slice(-6).toUpperCase()}</div>
                      {o.specialInstructions && (
                        <div className={styles.noteTag}>⚠️ {o.specialInstructions}</div>
                      )}
                    </td>
                    <td>
                      <div className={styles.itemsList}>
                        {o.items.map((i, idx) => (
                          <span key={idx} className={styles.itemChip}>{i.qty}× {i.name}</span>
                        ))}
                      </div>
                    </td>
                    <td>
                      <span className={styles.typeTag}>
                        {o.type === 'delivery' ? '🚚 Delivery' : '🏪 Pickup'}
                      </span>
                    </td>
                    <td className={styles.totalCell}>${Number(o.total).toFixed(2)}</td>
                    <td>
                      <span
                        className={styles.statusBadge}
                        style={{ background: cfg.bg, color: cfg.color }}
                      >
                        {cfg.label}
                      </span>
                    </td>
                    <td className={styles.timeCell}>{timeAgo(o.createdAt)}</td>
                    <td>
                      {nextStatus && (
                        <button
                          className={styles.advanceBtn}
                          onClick={() => advance(o._id, nextStatus)}
                          disabled={updating === o._id}
                          style={{ borderColor: cfg.color, color: cfg.color }}
                        >
                          {updating === o._id ? '…' : `→ ${STATUS_CONFIG[nextStatus].label}`}
                        </button>
                      )}
                      {o.status === 'pending' && (
                        <button
                          className={styles.cancelSmBtn}
                          onClick={() => advance(o._id, 'cancelled')}
                          disabled={updating === o._id}
                        >
                          ✕
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && !loading && (
                <tr>
                  <td colSpan={7} className={styles.emptyRow}>
                    No orders match this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}