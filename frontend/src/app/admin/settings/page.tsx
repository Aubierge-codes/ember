'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { api, restaurantApi } from '@/lib/api';
import { getRestaurantId, setRestaurantId } from '@/lib/onboarding';
import styles from './page.module.css';

export default function AdminSettingsPage() {
  const { user, logout } = useAuth();
  const { theme, toggle } = useTheme();
  const [activeTab, setActiveTab] = useState<'profile' | 'restaurant' | 'notifications' | 'security'>('profile');
  const [profile, setProfile] = useState({ name: user?.name || '', email: user?.email || '', phone: '+1 555 000 1234' });
  const [restaurant, setRestaurant] = useState({ id: '', name: '', address: '', type: 'fine_dining', description: '' });
  const [saved, setSaved] = useState(false);
  const [notifs, setNotifs] = useState({ newOrders: true, lowStock: true, reviews: false, weeklyReport: true });
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' });

  useEffect(() => {
    if (user) setProfile(p => ({ ...p, name: user.name, email: user.email }));
    const loadRestaurant = async () => {
      let rid = getRestaurantId();
      try {
        const { data } = await restaurantApi.mine();
        if (data?._id) {
          rid = data._id;
          setRestaurantId(rid);
          setRestaurant({
            id: data._id,
            name: data.name || '',
            address: data.address || '',
            type: data.type || 'fine_dining',
            description: data.description || '',
          });
        }
      } catch {}
    };
    loadRestaurant();
  }, [user]);

  const saveProfile = async () => {
    try { await api.patch('/users/me', profile); } catch {}
    setSaved(true); setTimeout(() => setSaved(false), 2500);
  };

  const saveRestaurant = async () => {
    if (!restaurant.id) return;
    try {
      await restaurantApi.update(restaurant.id, {
        name: restaurant.name,
        address: restaurant.address,
        type: restaurant.type,
        description: restaurant.description,
      });
      setSaved(true); setTimeout(() => setSaved(false), 2500);
    } catch {}
  };

  const TABS = [
    { key: 'profile',       label: '👤 Profile' },
    { key: 'restaurant',    label: '🏪 Restaurant' },
    { key: 'notifications', label: '🔔 Notifications' },
    { key: 'security',      label: '🔒 Security' },
  ] as const;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Account Settings</h1>
        <p>Manage your profile, restaurant details and preferences</p>
      </div>

      <div className={styles.layout}>
        <div className={styles.tabsSidebar}>
          {TABS.map(t => (
            <button key={t.key} className={`${styles.tabItem} ${activeTab === t.key ? styles.tabActive : ''}`} onClick={() => setActiveTab(t.key)}>
              {t.label}
            </button>
          ))}
          <div className={styles.tabDivider} />
          <div className={styles.themeRow}>
            <span>Theme</span>
            <button className={styles.themeToggle} onClick={toggle}>
              {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
            </button>
          </div>
          <button className={styles.logoutBtn} onClick={logout}>← Logout</button>
        </div>

        <div className={styles.content}>
          {saved && <div className={styles.savedBanner}>✅ Changes saved successfully!</div>}

          {activeTab === 'profile' && (
            <div className={styles.section}>
              <h2>Profile Information</h2>
              <p className={styles.sectionDesc}>Update your personal account details.</p>
              <div className={styles.avatarRow}>
                <div className={styles.avatar}>{user?.name?.[0] || 'A'}</div>
                <div>
                  <button className="btn btn-outline" style={{ fontSize: 13 }}>Change Photo</button>
                  <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>JPG, PNG up to 5MB</p>
                </div>
              </div>
              <div className={styles.formGrid}>
                {[
                  { key: 'name',  label: 'Full Name',     type: 'text',  placeholder: 'Your name' },
                  { key: 'email', label: 'Email Address',  type: 'email', placeholder: 'you@example.com' },
                  { key: 'phone', label: 'Phone Number',   type: 'tel',   placeholder: '+1 555 000 0000' },
                ].map(f => (
                  <div key={f.key} className={styles.field}>
                    <label>{f.label}</label>
                    <input className="input-field" type={f.type} placeholder={f.placeholder}
                      value={profile[f.key as keyof typeof profile]}
                      onChange={e => setProfile(p => ({ ...p, [f.key]: e.target.value }))} />
                  </div>
                ))}
              </div>
              <button className="btn btn-primary" onClick={saveProfile}>Save Changes</button>
            </div>
          )}

          {activeTab === 'restaurant' && (
            <div className={styles.section}>
              <h2>Restaurant Details</h2>
              <p className={styles.sectionDesc}>Update how your restaurant appears to customers.</p>
              <div className={styles.formGrid}>
                <div className={styles.field}>
                  <label>Restaurant Name</label>
                  <input className="input-field" value={restaurant.name} onChange={e => setRestaurant(p => ({ ...p, name: e.target.value }))} />
                </div>
                <div className={styles.field}>
                  <label>Type</label>
                  <select className="input-field" value={restaurant.type} onChange={e => setRestaurant(p => ({ ...p, type: e.target.value }))}>
                    <option value="fast_food">Fast Food</option>
                    <option value="fine_dining">Fine Dining</option>
                    <option value="cafe">Cafe</option>
                    <option value="food_truck">Food Truck</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className={styles.field} style={{ gridColumn: '1 / -1' }}>
                  <label>Address</label>
                  <input className="input-field" value={restaurant.address} onChange={e => setRestaurant(p => ({ ...p, address: e.target.value }))} />
                </div>
                <div className={styles.field} style={{ gridColumn: '1 / -1' }}>
                  <label>Description</label>
                  <textarea className="input-field" rows={3} value={restaurant.description} onChange={e => setRestaurant(p => ({ ...p, description: e.target.value }))} style={{ resize: 'none' }} />
                </div>
              </div>
              <button className="btn btn-primary" onClick={saveRestaurant}>Save Changes</button>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className={styles.section}>
              <h2>Notification Preferences</h2>
              <p className={styles.sectionDesc}>Choose what updates you want to receive.</p>
              <div className={styles.notifList}>
                {[
                  { key: 'newOrders',     label: 'New Orders',       desc: 'Get notified immediately when a new order comes in' },
                  { key: 'lowStock',      label: 'Low Stock Alerts',  desc: 'Alert when menu items are low or unavailable' },
                  { key: 'reviews',       label: 'Customer Reviews',  desc: 'Notifications for new customer reviews and ratings' },
                  { key: 'weeklyReport',  label: 'Weekly Report',     desc: 'Summary of performance sent every Monday' },
                ].map(n => (
                  <div key={n.key} className={styles.notifRow}>
                    <div>
                      <div className={styles.notifLabel}>{n.label}</div>
                      <div className={styles.notifDesc}>{n.desc}</div>
                    </div>
                    <button
                      className={`${styles.toggle} ${notifs[n.key as keyof typeof notifs] ? styles.toggleOn : ''}`}
                      onClick={() => setNotifs(p => ({ ...p, [n.key]: !p[n.key as keyof typeof notifs] }))}
                    >
                      <span className={styles.toggleThumb} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className={styles.section}>
              <h2>Security</h2>
              <p className={styles.sectionDesc}>Keep your account safe with a strong password.</p>
              <div className={styles.formGrid}>
                {[
                  { key: 'current', label: 'Current Password',  placeholder: '••••••••' },
                  { key: 'next',    label: 'New Password',       placeholder: '••••••••' },
                  { key: 'confirm', label: 'Confirm Password',   placeholder: '••••••••' },
                ].map(f => (
                  <div key={f.key} className={styles.field} style={{ gridColumn: '1 / -1' }}>
                    <label>{f.label}</label>
                    <input className="input-field" type="password" placeholder={f.placeholder}
                      value={passwords[f.key as keyof typeof passwords]}
                      onChange={e => setPasswords(p => ({ ...p, [f.key]: e.target.value }))} />
                  </div>
                ))}
              </div>
              <button className="btn btn-primary" onClick={saveProfile}>Update Password</button>

              <div className={styles.dangerZone}>
                <h3>Danger Zone</h3>
                <div className={styles.dangerRow}>
                  <div>
                    <strong>Deactivate Account</strong>
                    <p>Temporarily disable your restaurant from the platform.</p>
                  </div>
                  <button className="btn btn-outline" style={{ color: '#ef4444', borderColor: '#ef4444', fontSize: 13 }}>Deactivate</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
