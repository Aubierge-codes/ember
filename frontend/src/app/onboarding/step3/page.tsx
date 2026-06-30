'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from '../onboarding.module.css';
import { authApi, restaurantApi, menuApi } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import {
  getOnboardingData,
  saveOnboardingData,
  clearOnboardingData,
  hoursToOperatingHours,
  setRestaurantId,
  type OnboardingMenuItem,
} from '@/lib/onboarding';

const INITIAL_CATS = [
  { name: 'Appetizers', count: 0 },
  { name: 'Mains', count: 0 },
  { name: 'Drinks', count: 0 },
];

export default function Step3() {
  const router = useRouter();
  const { setAuth } = useAuth();
  const [cats, setCats] = useState(INITIAL_CATS);
  const [activeCat, setActiveCat] = useState('Appetizers');
  const [menuItems, setMenuItems] = useState<OnboardingMenuItem[]>([]);
  const [form, setForm] = useState({ name: '', price: '', desc: '' });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const saved = getOnboardingData();
    if (!saved.step1 || !saved.step2) {
      router.replace('/onboarding/step1');
      return;
    }
    if (saved.menuItems?.length) {
      setMenuItems(saved.menuItems);
      const counts = saved.menuItems.reduce((acc, item) => {
        acc[item.category] = (acc[item.category] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
      setCats((p) => p.map((c) => ({ ...c, count: counts[c.name] || 0 })));
    }
  }, [router]);

  const handle = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((p) => ({ ...p, [k]: e.target.value }));

  const saveItem = () => {
    if (!form.name || !form.price) return;
    const item: OnboardingMenuItem = {
      name: form.name,
      price: parseFloat(form.price),
      description: form.desc,
      category: activeCat,
    };
    const updated = [...menuItems, item];
    setMenuItems(updated);
    saveOnboardingData({ menuItems: updated });
    setCats((p) =>
      p.map((c) => (c.name === activeCat ? { ...c, count: c.count + 1 } : c)),
    );
    setForm({ name: '', price: '', desc: '' });
  };

  const finishRegistration = async () => {
    const data = getOnboardingData();
    if (!data.step1 || !data.step2) {
      router.replace('/onboarding/step1');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const { data: authData } = await authApi.register({
        name: data.step1.contactName,
        email: data.step1.email,
        password: data.step1.password,
        role: 'admin',
      });
      setAuth(authData.access_token, authData.user);

      const { data: restaurant } = await restaurantApi.create({
        name: data.step1.name,
        address: data.step1.address,
        phone: data.step1.phone,
        contactPerson: data.step1.contactName,
        type: data.step2.type,
        operatingHours: hoursToOperatingHours(data.step2.hours),
      });

      const restaurantId = restaurant._id;
      setRestaurantId(restaurantId);

      const items = data.menuItems || menuItems;
      await Promise.all(
        items.map((item) =>
          menuApi.addItem(restaurantId, {
            name: item.name,
            price: item.price,
            description: item.description,
            category: item.category,
          }),
        ),
      );

      clearOnboardingData();
      router.push('/onboarding/success');
    } catch {
      setError('Registration failed. That email may already be in use — try a different one.');
    } finally {
      setSubmitting(false);
    }
  };

  const activeItems = menuItems.filter((i) => i.category === activeCat);

  return (
    <div className={styles.page}>
      <div className={styles.card} style={{ maxWidth: 700, padding: '40px 48px', overflowY: 'auto', maxHeight: '100vh' }}>
        <Link href="/" className={styles.logo}><span className={styles.logoE}>E</span>mber</Link>
        <span className={styles.stepLabel}>STEP 3 OF 3</span>
        <h1>Build Your Menu</h1>
        <p style={{ marginBottom: 8 }}>Step 3 of 3: Define your culinary offerings and categories.</p>

        <div className={styles.progress} style={{ marginBottom: 20 }}>
          <div className={styles.progressBar}><div className={styles.progressFill} style={{ width: '100%' }} /></div>
          <div className={styles.stepDots}>
            {[1, 2, 3].map((s) => (
              <span key={s} className={`${styles.dot} ${s === 3 ? styles.dotActive : styles.dotDone}`}>
                {s < 3 ? '✓' : s}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.menuLayout}>
          <div className={styles.categoriesPanel}>
            <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '1px', marginBottom: 8 }}>MENU CATEGORIES</div>
            {cats.map((c) => (
              <div
                key={c.name}
                className={`${styles.catItem} ${activeCat === c.name ? styles.catItemActive : ''}`}
                onClick={() => setActiveCat(c.name)}
              >
                <span>{c.name}</span>
                <span className={styles.catCount}>{c.count}</span>
              </div>
            ))}
            <button
              className={styles.addCatBtn}
              onClick={() => {
                const n = prompt('Category name:');
                if (n) setCats((p) => [...p, { name: n, count: 0 }]);
              }}
            >
              + Add New Category
            </button>
          </div>

          <div className={styles.menuForm}>
            <h3>Add Item to {activeCat}</h3>
            <p>Describe the dish to WOW your customers.</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 12, marginBottom: 12 }}>
              <div className={styles.field}>
                <label>Item Name</label>
                <input className="input-field" placeholder="e.g. Crispy Calamari" value={form.name} onChange={handle('name')} />
              </div>
              <div className={styles.field}>
                <label>Price ($)</label>
                <input className="input-field" placeholder="14.99" value={form.price} onChange={handle('price')} style={{ width: 90 }} />
              </div>
            </div>
            <div className={styles.field} style={{ marginBottom: 12 }}>
              <label>Description</label>
              <textarea className="input-field" placeholder="Lightly breaded squid served with spicy marinara and lemon wedges…" rows={3} value={form.desc} onChange={handle('desc')} style={{ resize: 'none' }} />
            </div>
            <div className={styles.field} style={{ marginBottom: 16 }}>
              <label>Item Image</label>
              <div className={styles.imgUpload}>
                <span style={{ fontSize: 24 }}>📷</span>
                <span>Click to upload or drag &amp; drop photos</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={saveItem}>Save &amp; Add Another</button>
              <button className="btn btn-outline" onClick={() => setForm({ name: '', price: '', desc: '' })}>Discard</button>
            </div>

            <div className={styles.itemsBelow}>
              <div className={styles.itemsHeader}>
                <span>ADDED IN {activeCat.toUpperCase()} ({cats.find((c) => c.name === activeCat)?.count || 0})</span>
              </div>
              <div className={styles.itemsGrid}>
                {activeItems.map((e) => (
                  <div key={e.name} className={styles.miniItem}>
                    <div className={styles.miniImg}>🍽️</div>
                    <div className={styles.miniInfo}>
                      <strong>{e.name}</strong>
                      <span>${e.price.toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {error && <p style={{ color: '#ef4444', fontSize: 13, marginTop: 12 }}>{error}</p>}

        <div style={{ marginTop: 24, background: 'var(--bg-hover)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <strong style={{ fontSize: 14 }}>Ready to launch?</strong>
            <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>You can add more items later in the Admin Console.</p>
          </div>
          <button
            className="btn btn-primary"
            onClick={finishRegistration}
            disabled={submitting}
            style={{ gap: 8 }}
          >
            {submitting ? 'Creating…' : 'Finish Registration 🚀'}
          </button>
        </div>
      </div>

      <div className={styles.sidePanel} />
    </div>
  );
}
