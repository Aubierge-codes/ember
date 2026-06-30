'use client';
/**
 * ember/frontend/src/app/user/reservations/page.tsx
 *
 * What's new vs original:
 *  - Loads real data from API (no mock fallback)
 *  - SSE listener: when admin confirms/cancels, the user's list updates live
 *  - Inline "New Reservation" form (no separate /user/bookings redirect needed)
 *    — pre-fills restaurantId from the logged-in user's stored session
 *  - Polling fallback every 20 s
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { reservationApi, sseApi } from '@/lib/api';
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
  userId?: string;
}

const STATUS_COLORS: Record<ReservationStatus, { bg: string; color: string }> = {
  confirmed: { bg: 'rgba(34,197,94,0.12)',   color: '#22c55e' },
  cancelled: { bg: 'rgba(239,68,68,0.12)',   color: '#ef4444' },
  completed: { bg: 'rgba(148,163,184,0.12)', color: '#94a3b8' },
};

const BLANK_BOOKING = {
  venue: '',
  date: '',
  time: '19:00',
  guests: 2,
  specialRequests: '',
};

function getRestaurantId(): string {
  if (typeof window === 'undefined') return '';
  try {
    const user = JSON.parse(localStorage.getItem('ember-user') || '{}');
    return user.restaurantId || user.restaurant || '';
  } catch { return ''; }
}

function getUserId(): string {
  if (typeof window === 'undefined') return '';
  try {
    const user = JSON.parse(localStorage.getItem('ember-user') || '{}');
    return user._id || user.id || '';
  } catch { return ''; }
}

export default function ReservationsPage() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading]           = useState(true);
  const [filter, setFilter]             = useState<'all' | ReservationStatus>('all');
  const [cancelTarget, setCancelTarget] = useState<string | null>(null);
  const [showForm, setShowForm]         = useState(false);
  const [booking, setBooking]           = useState(BLANK_BOOKING);
  const [submitting, setSubmitting]     = useState(false);
  const [formError, setFormError]       = useState('');
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const currentUserId = getUserId();

  const load = useCallback(async () => {
    try {
      const { data } = await reservationApi.list();
      const list: Reservation[] = data?.items ?? (Array.isArray(data) ? data : []);
      setReservations(list);
    } catch { /* keep stale */ }
    finally { setLoading(false); }
  }, []);

  useEffect(() => {
    load();

    const closeSSE = sseApi.subscribe('reservations', (event) => {
      try {
        const incoming: Reservation = JSON.parse(
          typeof event.data === 'string' ? event.data : JSON.stringify(event.data),
        );
        // Only update if it belongs to this user
        if (incoming.userId && incoming.userId !== currentUserId) return;
        setReservations(prev => {
          const exists = prev.find(r => r._id === incoming._id);
          if (exists) return prev.map(r => r._id === incoming._id ? incoming : r);
          return [incoming, ...prev];
        });
      } catch { /* ignore */ }
    });

    pollRef.current = setInterval(load, 20_000);
    return () => { closeSSE(); if (pollRef.current) clearInterval(pollRef.current); };
  }, [load, currentUserId]);

  // ── Cancel ─────────────────────────────────────────
  const handleCancel = async (id: string) => {
    setReservations(p => p.map(r => r._id === id ? { ...r, status: 'cancelled' } : r));
    try {
      await reservationApi.delete(id);
    } catch { await load(); }
    setCancelTarget(null);
  };

  // ── New booking ────────────────────────────────────
  const handleBook = async () => {
    setFormError('');
    if (!booking.venue.trim() || !booking.date || !booking.time) {
      setFormError('Venue, date and time are required.');
      return;
    }
    setSubmitting(true);
    try {
      const { data } = await reservationApi.create({
        ...booking,
        restaurantId: getRestaurantId(),
        guests: Number(booking.guests),
      });
      setReservations(p => [data, ...p]);
      setShowForm(false);
      setBooking(BLANK_BOOKING);
    } catch (err: any) {
      setFormError(err?.response?.data?.message || 'Booking failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString('en-US', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
    });

  const filtered =
    filter === 'all' ? reservations : reservations.filter(r => r.status === filter);

  // ── Render ─────────────────────────────────────────
  return (
    <div className={styles.page}>

      {/* HEADER */}
      <div className={styles.header}>
        <div>
          <h1>My Reservations</h1>
          <p>Manage your upcoming and past table bookings</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          + New Reservation
        </button>
      </div>

      {/* STATS */}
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

      {/* LIST */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>Loading…</div>
      ) : filtered.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>📋</div>
          <h3>No reservations found</h3>
          <p>You don't have any {filter !== 'all' ? filter : ''} reservations yet.</p>
          <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => setShowForm(true)}>
            Make a Reservation
          </button>
        </div>
      ) : (
        <div className={styles.list}>
          {filtered.map(r => (
            <div key={r._id} className={styles.card}>
              <div className={styles.cardLeft}>
                <div className={styles.venueEmoji}>
                  {r.venue.toLowerCase().includes('pizza')    ? '🍕'
                  : r.venue.toLowerCase().includes('mixolog') ? '🍸'
                  : r.venue.toLowerCase().includes('steak')   ? '🥩'
                  : r.venue.toLowerCase().includes('cask')    ? '🏛️'
                  :                                             '🍽️'}
                </div>
                <div className={styles.venueInfo}>
                  <h3>{r.venue}</h3>
                  <div className={styles.metaRow}>
                    <span>📅 {formatDate(r.date)}</span>
                    <span>🕐 {r.time}</span>
                    <span>👥 {r.guests} {r.guests === 1 ? 'Guest' : 'Guests'}</span>
                  </div>
                  {r.specialRequests && (
                    <div className={styles.requestNote}>💬 {r.specialRequests}</div>
                  )}
                </div>
              </div>
              <div className={styles.cardRight}>
                <span
                  className={styles.statusBadge}
                  style={{
                    background: STATUS_COLORS[r.status].bg,
                    color:      STATUS_COLORS[r.status].color,
                  }}
                >
                  {r.status.charAt(0).toUpperCase() + r.status.slice(1)}
                </span>
                {r.status === 'confirmed' && (
                  <div className={styles.cardActions}>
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

      {/* NEW BOOKING MODAL */}
      {showForm && (
        <div className={styles.modalOverlay} onClick={() => setShowForm(false)}>
          <div className={styles.modal} style={{ maxWidth: 500, textAlign: 'left' }} onClick={e => e.stopPropagation()}>
            <h3 style={{ marginBottom: 20, fontSize: 20 }}>New Reservation</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Venue / Restaurant *
                </label>
                <input
                  className="input-field"
                  style={{ marginTop: 6 }}
                  placeholder="e.g. The Golden Cask"
                  value={booking.venue}
                  onChange={e => setBooking(p => ({ ...p, venue: e.target.value }))}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Date *
                  </label>
                  <input
                    className="input-field"
                    style={{ marginTop: 6 }}
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={booking.date}
                    onChange={e => setBooking(p => ({ ...p, date: e.target.value }))}
                  />
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Time *
                  </label>
                  <input
                    className="input-field"
                    style={{ marginTop: 6 }}
                    type="time"
                    value={booking.time}
                    onChange={e => setBooking(p => ({ ...p, time: e.target.value }))}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Number of Guests
                </label>
                <input
                  className="input-field"
                  style={{ marginTop: 6 }}
                  type="number"
                  min={1}
                  max={20}
                  value={booking.guests}
                  onChange={e => setBooking(p => ({ ...p, guests: parseInt(e.target.value) || 1 }))}
                />
              </div>

              <div>
                <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Special Requests
                </label>
                <textarea
                  className="input-field"
                  style={{ marginTop: 6, resize: 'none' }}
                  rows={3}
                  placeholder="Dietary needs, seating preferences…"
                  value={booking.specialRequests}
                  onChange={e => setBooking(p => ({ ...p, specialRequests: e.target.value }))}
                />
              </div>

              {formError && (
                <p style={{ color: '#ef4444', fontSize: 13 }}>{formError}</p>
              )}
            </div>

            <div className={styles.modalActions} style={{ justifyContent: 'flex-end', marginTop: 24 }}>
              <button className="btn btn-outline" onClick={() => setShowForm(false)} disabled={submitting}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={handleBook} disabled={submitting}>
                {submitting ? 'Booking…' : 'Confirm Reservation'}
              </button>
            </div>
          </div>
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
              <button
                className="btn btn-primary"
                style={{ background: '#ef4444' }}
                onClick={() => handleCancel(cancelTarget)}
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}