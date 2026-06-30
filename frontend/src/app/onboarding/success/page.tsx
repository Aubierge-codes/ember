'use client';
import Link from 'next/link';
import styles from '../onboarding.module.css';
import { TrendingUpIcon, UtensilsIcon, CheckCircleIcon } from '@/components/icons';

export default function OnboardingSuccess() {
  return (
    <div className={styles.successPage}>
      <div className={styles.successCard}>
        {/* Animated check mark instead of ✅ emoji */}
        <div className={styles.successIcon}>
          <CheckCircleIcon size={52} color="var(--ember-orange)" strokeWidth={1.5} />
        </div>
        <h1>Your restaurant is now on Ember!</h1>
        <p>Welcome to the future of restaurant management. Your digital storefront is live and ready for orders.</p>

        <div className={styles.successGrid}>
          <div className={styles.successFeature}>
            <TrendingUpIcon size={18} color="var(--ember-orange)" />
            <strong>Overview</strong>
            <span>Track sales and performance in real-time.</span>
          </div>
          <div className={styles.successFeature}>
            <UtensilsIcon size={18} color="var(--ember-orange)" />
            <strong>Manage Menu</strong>
            <span>Update your dishes and dynamic pricing.</span>
          </div>
        </div>

        <Link href="/admin/dashboard" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: 15 }}>
          Go to Dashboard →
        </Link>
        <p style={{ marginTop: 16, fontSize: 12, color: 'var(--text-muted)' }}>
          Need help getting started? <a href="#" style={{ color: 'var(--ember-orange)' }}>Read the Guide</a>
        </p>
      </div>
    </div>
  );
}
