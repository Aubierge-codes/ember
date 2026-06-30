'use client';
import { useState, useEffect } from 'react';
import { reservationApi } from '@/lib/api';
import styles from './page.module.css';

type ReservationStatus = 'confirmed' | 'cancelled' | 'completed';

interface Reservation {
  _id: string;
  venue: string;
  date: string;
  time: string;
  guests: number;
  status: ReservationStatus;
  specialRequests?: string;
  restaurantId?: string;
}

const STATUS_COLORS: Record<ReservationStatus, { bg: string; color: string }> = {
  confirmed:  { bg: 'rgba(34,197,94,0.12)',  color: '#22c55e' },
  cancelled:  { bg: 'rgba(239,68,68,0.12)',  color: '#ef4444' },
  completed:  { bg: 'rgba(148,163,184,0.12)', color: '#94a3b8' },
};

const MOCK: Reservation[] = [
  { _id: '1', venue: 'The Golden Cask',     date: '2026-10-06', time: '19:00', guests: 4, status: 'confirmed',  specialRequests: 'Window seat preferred' },
  { _id: '2', venue: 'Ember Pizza Co.',     date: '2026-09-20', time: '20:00', guests: 2, status: 'completed',  specialRequests: '' },
  { _id: '3', venue: 'Neon Mixology Bar',   date: '2026-08-14', time: '21:00', guests: 6, status: 'cancelled',  specialRequests: 'Birthday celebration' },
  { _id: '4', venue: 'Prime Cut Steakhouse',date: '2026-11-01', time: '18:30', guests: 3, status: 'confirmed',  specialRequests: '' },
];

export default function ReservationsPage() {
  const [reservations, setReservations] = useState<Reservation[]>(MOCK);
  const [filter, setFilter] = useState<'all' | ReservationStatus>('all');
  const [cancelTarget, setCancelTarget] = useState<string | null>(null);

  useEffect(() => {
    reservationApi.list().then(({ data }) => { if (data?.length) setReservations(data); }).catch(() => {});
  }, []);

  const filtered = filter === 'all' ? reservations : reservations.filter(r => r.status === filter);

  const handleCancel = async (id: string) => {
    try {
      await reservationApi.delete(id);
    } catch {}
    setReservations(p => p.map(r => r._id === id ? { ...r, status: 'cancelled' } : r));
    setCancelTarget(null);
  };

  const formatDate = (d: string) => new Date(d).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className={styles.page}>
      {/* HEADER */}
      <div className={styles.header}>
        <div>
          <h1>My Reservations</h1>
          <p>Manage all your upcoming and past table bookings</p>
        </div>
        <a href="/user/bookings" className="btn btn-primary">+ New Reservation</a>
      </div>

      {/* STATS ROW */}
      <div className={styles.statsRow}>
        {[
          { label: 'Upcoming',  value: reservations.filter(r => r.status === 'confirmed').length,  icon: '📅', color: '#22c55e' },
          { label: 'Completed', value: reservations.filter(r => r.status === 'completed').length,  icon: '✅', color: '#94a3b8' },
          { label: 'Cancelled', value: reservations.filter(r => r.status === 'cancelled').length,  icon: '❌', color: '#ef4444' },
          { label: 'Total',     value: reservations.length,                                        icon: '🗒️', color: 'var(--ember-orange)' },
        ].map(s => (
          <div key={s.label} className={styles.statCard}>
            <div className={styles.statIcon}>{s.icon}</div>
            <div className={styles.statNum} style={{ color: s.color }}>{s.value}</div>
            <div className={styles.statLabel}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* FILTER TABS */}
      <div className={styles.filterRow}>
        {(['all', 'confirmed', 'completed', 'cancelled'] as const).map(f => (
          <button
            key={f}
            className={`${styles.filterBtn} ${filter === f ? styles.filterActive : ''}`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
            <span className={styles.filterCount}>
              {f === 'all' ? reservations.length : reservations.filter(r => r.status === f).length}
            </span>
          </button>
        ))}
      </div>

      {/* RESERVATION CARDS */}
      {filtered.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>📋</div>
          <h3>No reservations found</h3>
          <p>You don't have any {filter !== 'all' ? filter : ''} reservations yet.</p>
          <a href="/user/bookings" className="btn btn-primary" style={{ marginTop: 16 }}>Make a Reservation</a>
        </div>
      ) : (
        <div className={styles.list}>
          {filtered.map(r => (
            <div key={r._id} className={styles.card}>
              <div className={styles.cardLeft}>
                <div className={styles.venueEmoji}>
                  {r.venue.includes('Cask') ? '🏛️' : r.venue.includes('Pizza') ? '🍕' : r.venue.includes('Mixology') ? '🍸' : '🥩'}
                </div>
                <div className={styles.venueInfo}>
                  <h3>{r.venue}</h3>
                  <div className={styles.metaRow}>
                    <span>📅 {formatDate(r.date)}</span>
                    <span>🕐 {r.time}</span>
                    <span>👥 {r.guests} {r.guests === 1 ? 'Guest' : 'Guests'}</span>
                  </div>
                  {r.specialRequests && (
                    <div className={styles.requestNote}>
                      💬 {r.specialRequests}
                    </div>
                  )}
                </div>
              </div>
              <div className={styles.cardRight}>
                <span
                  className={styles.statusBadge}
                  style={{ background: STATUS_COLORS[r.status].bg, color: STATUS_COLORS[r.status].color }}
                >
                  {r.status.charAt(0).toUpperCase() + r.status.slice(1)}
                </span>
                {r.status === 'confirmed' && (
                  <div className={styles.cardActions}>
                    <a href="/user/bookings" className="btn btn-outline" style={{ fontSize: 12, padding: '7px 14px' }}>
                      Modify
                    </a>
                    <button
                      className={styles.cancelBtn}
                      onClick={() => setCancelTarget(r._id)}
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CANCEL CONFIRM MODAL */}
      {cancelTarget && (
        <div className={styles.modalOverlay} onClick={() => setCancelTarget(null)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalIcon}>⚠️</div>
            <h3>Cancel Reservation?</h3>
            <p>This action cannot be undone. The venue will be notified immediately.</p>
            <div className={styles.modalActions}>
              <button className="btn btn-outline" onClick={() => setCancelTarget(null)}>Keep It</button>
              <button className="btn btn-primary" style={{ background: '#ef4444' }} onClick={() => handleCancel(cancelTarget)}>
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}