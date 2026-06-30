'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from '../onboarding.module.css';
import { ShieldIcon } from '@/components/icons';
import { getOnboardingData, saveOnboardingData } from '@/lib/onboarding';

export default function Step1() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: '', address: '', contactName: '', phone: '', email: '', password: '', confirm: '',
  });

  useEffect(() => {
    const saved = getOnboardingData().step1;
    if (saved) setForm((p) => ({ ...p, ...saved, confirm: saved.password }));
  }, []);

  const handle = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((p) => ({ ...p, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      alert('Passwords do not match.');
      return;
    }
    saveOnboardingData({
      step1: {
        name: form.name,
        address: form.address,
        contactName: form.contactName,
        phone: form.phone,
        email: form.email,
        password: form.password,
      },
    });
    router.push('/onboarding/step2');
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <Link href="/" className={styles.logo}><span className={styles.logoE}>E</span>mber</Link>
        <span className={styles.stepLabel}>ONBOARDING JOURNEY</span>
        <h1>Register your restaurant</h1>
        <p>Join thousands of culinary leaders using Ember to optimize their kitchen operations and front-of-house service.</p>

        <div className={styles.progress}>
          <div className={styles.progressBar}><div className={styles.progressFill} style={{ width: '33%' }} /></div>
          <div className={styles.stepDots}>
            {[1, 2, 3].map((s) => (
              <span key={s} className={`${styles.dot} ${s === 1 ? styles.dotActive : ''}`}>{s}</span>
            ))}
          </div>
        </div>

        <form className={styles.form} onSubmit={submit}>
          <div className={styles.field}>
            <label>Restaurant Name</label>
            <input className="input-field" placeholder="e.g. The Golden Ember" value={form.name} onChange={handle('name')} required />
          </div>
          <div className={styles.field}>
            <label>Business Address</label>
            <input className="input-field" placeholder="Street name, Building, City" value={form.address} onChange={handle('address')} required />
          </div>
          <div className={styles.row2}>
            <div className={styles.field}>
              <label>Contact Person</label>
              <input className="input-field" placeholder="Full legal name" value={form.contactName} onChange={handle('contactName')} required />
            </div>
            <div className={styles.field}>
              <label>Phone Number</label>
              <input className="input-field" placeholder="+1 234 567-8900" value={form.phone} onChange={handle('phone')} required />
            </div>
          </div>
          <div className={styles.field}>
            <label>Owner Email</label>
            <input className="input-field" type="email" placeholder="owner@restaurant.com" value={form.email} onChange={handle('email')} required />
          </div>
          <div className={styles.row2}>
            <div className={styles.field}>
              <label>Password</label>
              <input className="input-field" type="password" placeholder="••••••••" value={form.password} onChange={handle('password')} required minLength={6} />
            </div>
            <div className={styles.field}>
              <label>Confirm Password</label>
              <input className="input-field" type="password" placeholder="••••••••" value={form.confirm} onChange={handle('confirm')} required />
            </div>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '13px' }}>
            Continue to Step 2
          </button>
        </form>
      </div>

      <div className={styles.sidePanel}>
        <div className={styles.venuePreview}>
          <div className={styles.venueImg}>
            <svg viewBox="0 0 120 100" width="80" height="68" fill="none" aria-hidden="true">
              <rect x="20" y="30" width="80" height="60" rx="2" fill="rgba(244,99,30,0.15)" stroke="rgba(244,99,30,0.4)" strokeWidth="1.5" />
              {[28, 44, 60, 76, 92].map((x) => (
                <rect key={x} x={x} y="30" width="8" height="60" rx="1" fill="rgba(244,99,30,0.2)" />
              ))}
              <path d="M15 30 L60 8 L105 30Z" fill="rgba(244,99,30,0.2)" stroke="rgba(244,99,30,0.4)" strokeWidth="1.5" />
              <rect x="30" y="88" width="60" height="5" rx="1" fill="rgba(244,99,30,0.25)" />
              <rect x="24" y="93" width="72" height="5" rx="1" fill="rgba(244,99,30,0.15)" />
              <rect x="52" y="64" width="16" height="26" rx="2" fill="rgba(244,99,30,0.35)" />
              <rect x="28" y="44" width="14" height="16" rx="1" fill="rgba(244,99,30,0.3)" />
              <rect x="78" y="44" width="14" height="16" rx="1" fill="rgba(244,99,30,0.3)" />
            </svg>
          </div>
          <div className={styles.venueOverlay}>
            <blockquote>&quot;Ember just launched. We manage our flow seamlessly — the onboarding was exceptional.&quot;</blockquote>
          </div>
        </div>
        <div className={styles.secureBox}>
          <span className={styles.secureIcon}>
            <ShieldIcon size={22} color="var(--ember-orange)" strokeWidth={1.5} />
          </span>
          <div>
            <strong>Secure &amp; Private</strong>
            <p>Your business data is encrypted with enterprise-grade protocols. We never share your contact information with third parties.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
