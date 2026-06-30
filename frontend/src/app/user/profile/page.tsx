'use client';
import { useAuth } from '@/contexts/AuthContext';
import { useState } from 'react';
import styles from './page.module.css';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const [notifs, setNotifs] = useState({ orders: true, promos: false, tips: true });

  return (
    <div className={styles.page}>
      {/* LEFT – Profile Info */}
      <div className={styles.left}>
        <div className={styles.profileCard}>
          <div className={styles.avatarWrap}>
            <div className={styles.avatarBig}>{user?.name?.[0] || 'A'}</div>
            <div className={styles.onlineDot} />
          </div>
          <div>
            <h2>{user?.name || 'Alex Henderson'}</h2>
            <p>{user?.email || 'alex.henderson@premium-dining.com'}</p>
            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              <span className={styles.tag}>🌍 New York, NY</span>
              <span className={styles.tag}>📅 Joined Oct 2023</span>
            </div>
          </div>
        </div>

        {/* PERSONAL INFO */}
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <h3>Personal Information</h3>
            <button className={styles.editBtn}>Edit</button>
          </div>
          <div className={styles.infoGrid}>
            <div><label>Full Name</label><p>{user?.name || 'Codeau Isobaie'}</p></div>
            <div><label>Phone Number</label><p>+1 (555) 012-4567</p></div>
            <div><label>Date of Birth</label><p>March 14, 1992</p></div>
          </div>
        </div>

        {/* PAYMENT */}
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <h3>Payment Methods</h3>
            <button className={styles.addBtn}>Add New</button>
          </div>
          <div className={styles.paymentList}>
            {[
              { type: 'Visa', last4: '4242', default: true },
              { type: 'Apple Pay', last4: '', default: false },
            ].map((pm) => (
              <div key={pm.type} className={styles.paymentItem}>
                <span className={styles.payIcon}>{pm.type === 'Visa' ? '💳' : '🍎'}</span>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>
                    {pm.type}{pm.last4 && ` •••• ${pm.last4}`}
                  </div>
                  {pm.default && <span className={styles.defaultBadge}>Default</span>}
                </div>
                <button style={{ marginLeft: 'auto', background: 'none', color: 'var(--text-muted)', fontSize: 18 }}>⋮</button>
              </div>
            ))}
          </div>
        </div>

        {/* ADDRESSES */}
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <h3>Saved Addresses</h3>
            <button className={styles.editBtn}>Manage</button>
          </div>
          {[
            { name: 'Home Office', addr: '55 Oak St, Apt 4B, New York, NY 10002' },
            { name: 'HQ Midtown', addr: '201 Avenue of the Americas, 15th Floor, New York, NY 10036' },
          ].map((a) => (
            <div key={a.name} className={styles.addressItem}>
              <span>🏠</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700 }}>{a.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{a.addr}</div>
              </div>
            </div>
          ))}
        </div>

        {/* PRIVACY */}
        <div className={styles.privacyCard}>
          <div style={{ fontSize: 28, marginBottom: 10 }}>⚙️</div>
          <h3>Account Privacy &amp; Control</h3>
          <p>Need to take a break or leave us for good? You can manage your data or privacy settings or deactivate your account here.</p>
          <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
            <button className="btn btn-outline" style={{ fontSize: 13 }}>Download Data</button>
            <button className="btn btn-outline" style={{ fontSize: 13, color: '#ef4444', borderColor: '#ef4444' }}>Deactivate Account</button>
          </div>
        </div>
      </div>

      {/* RIGHT – Loyalty + Notifications */}
      <div className={styles.right}>
        {/* LOYALTY */}
        <div className={styles.loyaltyCard}>
          <div className={styles.loyaltyTop}>
            <div className={styles.proLabel}>PRO MEMBER</div>
            <div className={styles.loyaltyPoints}>
              <span className={styles.pts}>12,450</span>
              <span>LOYALTY POINTS</span>
            </div>
          </div>
          <div className={styles.loyaltyProgress}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
              <span>Progress to Platinum</span>
              <span style={{ fontWeight: 700 }}>40%</span>
            </div>
            <div className={styles.progressBar}><div className={styles.progressFill} style={{ width: '40%' }} /></div>
          </div>
          <button className={styles.redeemBtn}>Redeem Rewards</button>
        </div>

        {/* NOTIFICATIONS */}
        <div className={styles.section}>
          <h3 style={{ marginBottom: 16 }}>Notifications</h3>
          {[
            { key: 'orders', label: 'Order Updates', desc: 'Get status updates for your orders' },
            { key: 'promos', label: 'Promotions & Offers', desc: 'Exclusive deals sent weekly' },
            { key: 'tips', label: 'Dining Tips', desc: 'Personalized recommendations for you' },
          ].map((n) => (
            <div key={n.key} className={styles.notifRow}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{n.label}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{n.desc}</div>
              </div>
              <button
                className={`${styles.toggle} ${notifs[n.key as keyof typeof notifs] ? styles.toggleOn : ''}`}
                onClick={() => setNotifs((p) => ({ ...p, [n.key]: !p[n.key as keyof typeof notifs] }))}
              >
                <span className={styles.toggleThumb} />
              </button>
            </div>
          ))}
        </div>

        <button className="btn btn-outline" onClick={logout} style={{ width: '100%', justifyContent: 'center', color: '#ef4444', borderColor: '#ef4444' }}>
          ← Logout
        </button>
      </div>
    </div>
  );
}
