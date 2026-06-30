'use client';
import { useState } from 'react';
import styles from './page.module.css';

const DAYS = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];
const TIMES = ['18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30'];
const DATES = [28, 29, 30, 31, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export default function BookingsPage() {
  const [guests, setGuests] = useState(4);
  const [selectedDate, setSelectedDate] = useState(6);
  const [selectedTime, setSelectedTime] = useState('19:00');
  const [venue, setVenue] = useState('The Golden Cask');
  const [note, setNote] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  if (confirmed) {
    return (
      <div className={styles.successWrap}>
        <div className={styles.successCard}>
          <div className={styles.successIcon}>✅</div>
          <h2>Reservation Confirmed!</h2>
          <p>Your table at <strong>{venue}</strong> is booked for <strong>{guests} guests</strong> on Friday, Oct 6 at {selectedTime}.</p>
          <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 8 }}>A confirmation has been sent to your email.</p>
          <button className="btn btn-primary" style={{ marginTop: 24 }} onClick={() => setConfirmed(false)}>
            Make Another Reservation
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.form}>
        <h1 className={styles.title}>Reserve a Table</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 28 }}>Select your spot at Ember's finest locations.</p>

        {/* VENUE & GUESTS */}
        <div className={styles.row2}>
          <div className={styles.field}>
            <label>Select Venue</label>
            <select className="input-field" value={venue} onChange={(e) => setVenue(e.target.value)}>
              {['The Golden Cask', 'Ember Pizza Co.', 'Neon Mixology Bar', 'Prime Cut Steakhouse'].map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </div>
          <div className={styles.field}>
            <label>Guests</label>
            <div className={styles.guestCtrl}>
              <button className={styles.guestBtn} onClick={() => setGuests((p) => Math.max(1, p - 1))}>−</button>
              <span>{String(guests).padStart(2, '0')}</span>
              <button className={styles.guestBtn} onClick={() => setGuests((p) => Math.min(20, p + 1))}>+</button>
            </div>
          </div>
        </div>

        {/* DATE PICKER */}
        <div className={styles.section}>
          <label>Select Date &amp; Time</label>
          <div className={styles.calHeader}>
            {DAYS.map((d) => <span key={d} className={styles.dayLabel}>{d}</span>)}
          </div>
          <div className={styles.calGrid}>
            {DATES.map((d) => (
              <button
                key={d}
                className={`${styles.dateBtn} ${d === selectedDate ? styles.dateActive : ''}`}
                onClick={() => setSelectedDate(d)}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* TIME SLOTS */}
        <div className={styles.timeGrid}>
          {TIMES.map((t) => (
            <button
              key={t}
              className={`${styles.timeSlot} ${t === selectedTime ? styles.timeActive : ''} ${t === '21:30' ? styles.timeFull : ''}`}
              onClick={() => t !== '21:30' && setSelectedTime(t)}
              disabled={t === '21:30'}
            >
              {t}
            </button>
          ))}
        </div>

        {/* NOTE */}
        <div className={styles.field} style={{ marginTop: 16 }}>
          <label>Special Requests (optional)</label>
          <textarea
            className="input-field"
            rows={3}
            placeholder="Allergies, anniversaries, or seating preferences…"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            style={{ resize: 'none' }}
          />
        </div>
      </div>

      {/* BOOKING SUMMARY */}
      <div className={styles.summary}>
        <div className={styles.venueCard}>
          <div className={styles.venueImg}>🏛️</div>
          <div className={styles.venueInfo}>
            <h3>Venue Atmosphere</h3>
            <span>{venue}</span>
          </div>
        </div>

        <div className={styles.summaryCard}>
          <h3>Booking Summary</h3>
          <div className={styles.summaryRows}>
            <div className={styles.sRow}><span>Date</span><strong>Friday, Oct 6</strong></div>
            <div className={styles.sRow}><span>Time</span><strong>{selectedTime} PM</strong></div>
            <div className={styles.sRow}><span>Guests</span><strong>{String(guests).padStart(2, '0')} Adults</strong></div>
          </div>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', margin: '12px 0' }}>We'll send a reminder 2 hours before your reservation via email.</p>
          <button
            className="btn btn-primary"
            style={{ width: '100%', justifyContent: 'center', padding: '13px' }}
            onClick={() => setConfirmed(true)}
          >
            Confirm Reservation →
          </button>
          <p style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center', marginTop: 8 }}>No booking fees applied. Cancel up to 2h before.</p>
        </div>
      </div>
    </div>
  );
}
