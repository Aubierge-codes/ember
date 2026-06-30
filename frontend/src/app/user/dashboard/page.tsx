'use client';
import { useAuth } from '@/contexts/AuthContext';
import styles from './page.module.css';
import {
  UtensilsIcon, CocktailIcon, CakeIcon, TagIcon, ZapIcon,
  StarIcon, ClockIcon, HeartIcon,
} from '@/components/icons';

const PICKS = [
  { name: 'The Golden Cask', cuisine: 'French Fusion', price: '$$$', distance: '0.6 mi', time: '25–35 min', rating: 4.8, plate: 'cask' },
  { name: 'Ember Pizza Co.', cuisine: 'Wood-fired Pizzas', price: '$$', distance: '1.2 mi', time: '20–30 min', rating: 4.6, plate: 'pizza' },
  { name: 'Neon Mixology Bar', cuisine: 'Craft Cocktails', price: '$$$', distance: '0.9 mi', time: 'Walk-in only', rating: 4.9, plate: 'cocktail' },
  { name: 'Prime Cut Steakhouse', cuisine: 'Premium Steaks', price: '$$$$', distance: '1.5 mi', time: 'Reservation', rating: 4.7, plate: 'steak' },
];

const CATEGORIES = [
  { label: 'Food', Icon: UtensilsIcon },
  { label: 'Drinks', Icon: CocktailIcon },
  { label: 'Desserts', Icon: CakeIcon },
  { label: 'Deals', Icon: TagIcon },
  { label: 'Events', Icon: ZapIcon },
];

function DashboardPlate({ type }: { type: string }) {
  const plates: Record<string, JSX.Element> = {
    cask: (
      <svg viewBox="0 0 64 64" width="40" height="40" aria-hidden="true">
        <rect x="8" y="24" width="48" height="32" rx="2" fill="rgba(244,99,30,0.1)" stroke="var(--ember-orange)" strokeWidth="1.5" />
        <path d="M4 24 L32 8 L60 24 Z" fill="rgba(244,99,30,0.15)" stroke="var(--ember-orange)" strokeWidth="1.5" />
        <rect x="24" y="40" width="16" height="16" fill="rgba(244,99,30,0.2)" stroke="var(--ember-orange)" strokeWidth="1" />
        {[14, 26, 38, 50].map((x) => (
          <rect key={x} x={x} y="28" width="6" height="8" rx="1" fill="currentColor" opacity="0.3" />
        ))}
      </svg>
    ),
    pizza: (
      <svg viewBox="0 0 64 64" width="40" height="40" aria-hidden="true">
        <ellipse cx="32" cy="32" r="24" fill="rgba(244,99,30,0.1)" stroke="var(--ember-orange)" strokeWidth="1.5" />
        <path d="M32 8 L32 56 M8 32 L56 32" stroke="var(--ember-orange)" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="24" cy="24" r="3" fill="var(--ember-orange)" />
        <circle cx="40" cy="28" r="2.5" fill="var(--ember-orange)" />
        <circle cx="32" cy="42" r="3.5" fill="var(--ember-orange)" />
      </svg>
    ),
    cocktail: (
      <svg viewBox="0 0 64 64" width="40" height="40" aria-hidden="true">
        <path d="M12 12 L52 12 L36 36 L36 48 L48 48 L48 52 L16 52 L16 48 L28 48 L28 36 Z" fill="rgba(244,99,30,0.1)" stroke="var(--ember-orange)" strokeWidth="1.5" />
        <circle cx="24" cy="20" r="3" fill="var(--ember-orange)" />
        <line x1="12" y1="12" x2="52" y2="12" stroke="var(--ember-orange)" strokeWidth="2" />
      </svg>
    ),
    steak: (
      <svg viewBox="0 0 64 64" width="40" height="40" aria-hidden="true">
        <ellipse cx="32" cy="40" rx="20" ry="12" fill="rgba(244,99,30,0.1)" stroke="var(--ember-orange)" strokeWidth="1.5" />
        <path d="M20 38 Q32 26 44 38" stroke="var(--ember-orange)" strokeWidth="1.5" fill="none" />
        <path d="M24 44 Q32 32 40 44" stroke="var(--ember-orange)" strokeWidth="1.5" fill="none" />
      </svg>
    ),
  };
  return plates[type] ?? null;
}

export default function UserDashboard() {
  const { user } = useAuth();

  return (
    <div className={styles.page}>
      {/* PROMO BANNER */}
      <div className={styles.banner}>
        <div className={styles.bannerLeft}>
          <span className={styles.bannerTag}>Explore Now →</span>
          <h1>Mixology Masters<br /><span className={styles.accent}>Happy Hour 40% Off</span></h1>
          <p>Experience the city's most innovative cocktails all this week, every Monday from 5PM to 8PM.</p>
          <button className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            Claim This Offer <ClockIcon size={14} />
          </button>
        </div>
        <div className={styles.bannerEmoji} style={{ opacity: 0.85 }}>
          <svg viewBox="0 0 80 80" width="80" height="80" fill="none" aria-hidden="true" style={{ color: 'var(--ember-orange)' }}>
            <ellipse cx="40" cy="72" rx="16" ry="4" fill="currentColor" opacity="0.15" />
            <path d="M40 56 L40 72" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M12 18 L68 18 L44 44 L44 56 L36 56 L36 44 Z" fill="currentColor" opacity="0.25" />
            <path d="M12 18 L68 18 L44 44 L44 56 L36 56 L36 44 Z" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="24" cy="30" r="4" fill="currentColor" opacity="0.4" />
            <circle cx="56" cy="26" r="3" fill="currentColor" opacity="0.3" />
            <path d="M44 10 Q48 6 52 10" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
            <line x1="48" y1="10" x2="48" y2="18" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>
      </div>

      {/* CATEGORIES */}
      <div className={styles.catSection}>
        <div className={styles.secRow}>
          <h2>Browse Categories</h2>
          <a href="/user/menu" style={{ color: 'var(--ember-orange)', fontSize: 13, fontWeight: 600 }}>View All</a>
        </div>
        <div className={styles.catRow}>
          {CATEGORIES.map((c, i) => (
            <button key={c.label} className={`${styles.catPill} ${i === 0 ? styles.catActive : ''}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <c.Icon size={14} color="currentColor" /> {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* HANDPICKED */}
      <div className={styles.section}>
        <div className={styles.secRow}>
          <div>
            <h2>Handpicked for You</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginTop: 4 }}>
              Top-rated establishments based on your preference
            </p>
          </div>
        </div>
        <div className={styles.picksGrid}>
          {PICKS.map((p) => (
            <div key={p.name} className={styles.pickCard}>
              <div className={styles.pickImg} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <DashboardPlate type={p.plate} />
              </div>
              <div className={styles.pickBody}>
                <div className={styles.pickTop}>
                  <h4>{p.name}</h4>
                  <span className={styles.rating} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <StarIcon size={12} color="var(--ember-orange)" style={{ fill: 'var(--ember-orange)' }} /> {p.rating}
                  </span>
                </div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{p.cuisine}</p>
                <div className={styles.pickMeta}>
                  <span>{p.distance}</span>
                  <span>·</span>
                  <span>{p.time}</span>
                  <span>·</span>
                  <span style={{ color: 'var(--ember-orange)' }}>{p.price}</span>
                </div>
                <button className={styles.heart} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <HeartIcon size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* JOIN PRO BANNER */}
      <div className={styles.proBanner}>
        <div>
          <h3>Get unlimited free delivery and 10% cash back on all dining experiences</h3>
          <button className="btn btn-primary" style={{ marginTop: 14 }}>Join Pro</button>
        </div>
        <div className={styles.proAppBtns}>
          <div>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>Also available on</p>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-outline" style={{ fontSize: 12 }}>App Store</button>
              <button className="btn btn-outline" style={{ fontSize: 12 }}>Google Play</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
