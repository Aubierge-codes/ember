'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from '../onboarding.module.css';
import { getOnboardingData, saveOnboardingData } from '@/lib/onboarding';
import {
  UtensilsIcon, CocktailIcon, ZapIcon, TruckIcon, CheckCircleIcon, UsersIcon,
} from '@/components/icons';

// Professional type icons (SVG) replacing emoji
const TYPE_ICONS: Record<string, React.FC<{ size?: number; color?: string; strokeWidth?: number }>> = {
  fast_food: UtensilsIcon,
  fine_dining: CocktailIcon,
  cafe: ZapIcon,
  food_truck: TruckIcon,
  other: UtensilsIcon,
};

const TYPES = [
  { key: 'fast_food', Icon: UtensilsIcon, name: 'Fast Food', desc: 'Quick service, high volume, counter-based ordering.' },
  { key: 'fine_dining', Icon: CocktailIcon, name: 'Fine Dining', desc: 'Full table service, reservations, and multi-course meals.' },
  { key: 'cafe', Icon: ZapIcon, name: 'Cafe', desc: 'Casual coffee, light snacks, and relaxed atmosphere.' },
  { key: 'food_truck', Icon: TruckIcon, name: 'Food Truck & Pop-up', desc: 'Mobile operations with rotating locations and combo menus.' },
  { key: 'other', Icon: UtensilsIcon, name: 'Other', desc: 'Any other dining format or service model.' },
];

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function Step2() {
  const router = useRouter();
  const [selectedType, setSelectedType] = useState('fast_food');
  const [hours, setHours] = useState(
    DAYS.map((d, i) => ({ day: d, open: i < 5, from: '09:00', to: '22:00' }))
  );

  useEffect(() => {
    const saved = getOnboardingData();
    if (!saved.step1) router.replace('/onboarding/step1');
    if (saved.step2) {
      setSelectedType(saved.step2.type);
      setHours(saved.step2.hours);
    }
  }, [router]);

  const goNext = () => {
    saveOnboardingData({ step2: { type: selectedType, hours } });
    router.push('/onboarding/step3');
  };

  const toggleDay = (i: number) =>
    setHours((p) => p.map((h, idx) => idx === i ? { ...h, open: !h.open } : h));

  return (
    <div className={styles.page}>
      <div className={styles.card} style={{ maxWidth: 620, padding: '40px 56px', overflowY: 'auto', maxHeight: '100vh' }}>
        <Link href="/" className={styles.logo}><span className={styles.logoE}>E</span>mber</Link>
        <span className={styles.stepLabel}>STEP 2 OF 3</span>
        <h1>Tell us about your service</h1>
        <p>Define your restaurant's identity and when you'll be welcoming guests.</p>

        <div className={styles.progress} style={{ marginBottom: 24 }}>
          <div className={styles.progressBar}><div className={styles.progressFill} style={{ width: '66%' }} /></div>
          <div className={styles.stepDots}>
            {[1, 2, 3].map((s) => (
              <span key={s} className={`${styles.dot} ${s === 2 ? styles.dotActive : s < 2 ? styles.dotDone : ''}`}>
                {s < 2 ? <CheckCircleIcon size={12} strokeWidth={2.5} /> : s}
              </span>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 20 }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.8px' }}>
            Restaurant Type
          </h3>
          <div className={styles.typeGrid}>
            {TYPES.slice(0, 3).map((t) => (
              <div
                key={t.key}
                className={`${styles.typeCard} ${selectedType === t.key ? styles.typeCardActive : ''}`}
                onClick={() => setSelectedType(t.key)}
              >
                <div className={styles.typeIcon}>
                  <t.Icon size={20} color={selectedType === t.key ? 'var(--ember-orange)' : 'var(--text-secondary)'} strokeWidth={1.5} />
                </div>
                <h4>{t.name}</h4>
                <p>{t.desc}</p>
              </div>
            ))}
            {TYPES.slice(3).map((t) => (
              <div
                key={t.key}
                className={`${styles.typeCard} ${selectedType === t.key ? styles.typeCardActive : ''}`}
                style={{ display: 'flex', alignItems: 'center', gap: 12 }}
                onClick={() => setSelectedType(t.key)}
              >
                <div className={styles.typeIcon} style={{ marginBottom: 0 }}>
                  <t.Icon size={20} color={selectedType === t.key ? 'var(--ember-orange)' : 'var(--text-secondary)'} strokeWidth={1.5} />
                </div>
                <div><h4 style={{ marginBottom: 2 }}>{t.name}</h4><p>{t.desc}</p></div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className={styles.hoursHeader}>
            <h3>Operating Hours</h3>
            <button className={styles.applyAll}>Apply to All Days</button>
          </div>
          {hours.map((h, i) => (
            <div key={h.day} className={styles.hourRow}>
              <input type="checkbox" checked={h.open} onChange={() => toggleDay(i)} />
              <span className={styles.dayName}>{h.day.slice(0, 3)}</span>
              {h.open ? (
                <>
                  <input className={styles.timeInput} type="time" value={h.from} onChange={(e) => setHours((p) => p.map((x, idx) => idx === i ? { ...x, from: e.target.value } : x))} />
                  <span className={styles.dash}>To</span>
                  <input className={styles.timeInput} type="time" value={h.to} onChange={(e) => setHours((p) => p.map((x, idx) => idx === i ? { ...x, to: e.target.value } : x))} />
                  {i === 0 && <span className={styles.nightShiftBadge}>NIGHT SHIFT</span>}
                </>
              ) : (
                <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>CLOSED</span>
              )}
            </div>
          ))}
        </div>

        <div className={styles.formFooter} style={{ marginTop: 24 }}>
          <button className={styles.prevBtn} onClick={() => router.push('/onboarding/step1')}>← Previous</button>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-outline" style={{ fontSize: 13 }}>Save Draft</button>
            <button className="btn btn-primary" onClick={goNext}>Next: Menu Setup →</button>
          </div>
        </div>
      </div>

      <div className={styles.sidePanel}>
        <div className={styles.secureBox}>
          <span className={styles.secureIcon}>
            <UsersIcon size={22} color="var(--ember-orange)" strokeWidth={1.5} />
          </span>
          <div>
            <strong>Need help with your business model?</strong>
            <p>Our specialists are available 24/7 to help you configure the best operational settings. <a href="#" style={{ color: 'var(--ember-orange)' }}>Chat with us now.</a></p>
          </div>
        </div>
      </div>
    </div>
  );
}
