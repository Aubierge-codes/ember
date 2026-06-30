'use client';
import Link from 'next/link';
import { useTheme } from '@/contexts/ThemeContext';
import styles from './page.module.css';
import {
  SunIcon, MoonIcon, MenuIcon, CalendarIcon, TrophyIcon, ZapIcon,
  FlameIcon, StarIcon, CocktailIcon, UtensilsIcon, ArrowRightIcon,
} from '@/components/icons';

function BurgerIllustration() {
  return (
    <svg viewBox="0 0 64 52" width="48" height="38" aria-hidden="true">
      <rect x="8" y="34" width="48" height="14" rx="5" fill="#c47a2b" />
      <rect x="12" y="28" width="40" height="8" rx="2" fill="#7bc67e" />
      <rect x="8" y="21" width="48" height="9" rx="2" fill="#e8a838" />
      <rect x="12" y="15" width="40" height="8" rx="2" fill="#d44" />
      <ellipse cx="32" cy="14" rx="24" ry="9" fill="#d9844a" />
    </svg>
  );
}

function WingsIllustration() {
  return (
    <svg viewBox="0 0 64 52" width="48" height="38" aria-hidden="true">
      <path d="M12 42 Q8 32 16 24 Q24 16 30 14 Q34 18 36 26 Q40 34 46 36 Q52 40 50 46 Q42 52 32 50 Q18 50 12 42Z" fill="#d97b3a" />
      <path d="M18 40 Q16 34 20 28 Q24 22 28 20" stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.5" />
      <circle cx="38" cy="28" r="3" fill="#b05a20" opacity="0.7" />
    </svg>
  );
}

const FEATURES = [
  { Icon: MenuIcon, title: 'Trending Menus', desc: 'Stay ahead of the curve with our real-time trending list of dishes and drinks that are taking the city by storm.' },
  { Icon: CalendarIcon, title: 'Instant Reservations', desc: 'Book your favourite restaurants instantly at a single tap.' },
  { Icon: TrophyIcon, title: 'Loyalty Perks', desc: 'Earn points on every order and redeem for exclusive rewards.' },
  { Icon: ZapIcon, title: 'Supafast', desc: 'Lightning-quick checkout and delivery tracking in real time.' },
];

const CURATED = [
  { name: 'The Truffle Margherita', price: '$24', Icon: UtensilsIcon, tag: "Chef's Pick" },
  { name: 'Midnight Ganache', price: '$16', Icon: StarIcon, tag: 'Trending' },
  { name: 'Sunset Negroni', price: '$14', Icon: CocktailIcon, tag: 'Bar Special' },
  { name: 'Superfood Harvest', price: '$19', Icon: FlameIcon, tag: 'Healthy' },
];

export default function HomePage() {
  const { theme, toggle } = useTheme();

  return (
    <div className={styles.page}>
      {/* NAV */}
      <nav className={styles.nav}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoE}>E</span>mber
        </Link>
        
        <div className={styles.navActions}>
          <button className={styles.themeToggle} onClick={toggle} title="Toggle theme">
            {theme === 'dark' ? <SunIcon size={16} /> : <MoonIcon size={16} />}
          </button>
          <Link href="/auth/login" className="btn btn-outline">Log In</Link>
          <Link href="/auth/register" className="btn btn-primary">Get Started</Link>
        </div>
      </nav>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.heroBadge}>PREMIUM DINING EXPERIENCE</span>
          <h1 className={styles.heroTitle}>
            Taste the<br />
            <span className={styles.heroAccent}>Extraordinary.</span>
          </h1>
          <p className={styles.heroDesc}>
            Ember connects you with the most exclusive food and restaurants in the city. Fine booking, curated menus, and seamless payments.
          </p>
          <div className={styles.heroCta}>
            <Link href="/auth/register" className="btn btn-primary">Get Started <ArrowRightIcon size={14} /></Link>
            <Link href="/user/menu" className="btn btn-outline">Explore Menu</Link>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.heroCard}>
            <div className={styles.heroCardImg} style={{ background: 'linear-gradient(135deg,#2a1a0e,#4a2c1a)' }}>
              <BurgerIllustration />
            </div>
            <div className={styles.heroCardInfo}>
              <span>Wagyu Beef Burger</span>
              <span className={styles.heroCardPrice}>$28.00</span>
            </div>
          </div>
          <div className={`${styles.heroCard} ${styles.heroCard2}`}>
            <div className={styles.heroCardImg} style={{ background: 'linear-gradient(135deg,#1a2a0e,#2c4a1a)' }}>
              <WingsIllustration />
            </div>
            <div className={styles.heroCardInfo}>
              <span>Grilled Wagyu Wings</span>
              <span className={styles.heroCardPrice}>$19.99</span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className={styles.features}>
        <h2 className={styles.sectionTitle}>Experience the <span className={styles.accent}>Ember</span> Edge</h2>
        <p className={styles.sectionSub}>Elevate your dining experience with our cutting-edge features designed for the modern foodie.</p>
        <div className={styles.featureGrid}>
          {FEATURES.map((f) => (
            <div key={f.title} className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <f.Icon size={20} color="var(--ember-orange)" />
              </div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CURATED */}
      <section className={styles.curated}>
        <h2 className={styles.sectionTitle}>Curated Selections</h2>
        <p className={styles.sectionSub}>Our chefs and managers curate these fan-favourite highlights from our partner network.</p>
        <div className={styles.curatedGrid}>
          {CURATED.map((item) => (
            <div key={item.name} className={styles.curatedCard}>
              <div className={styles.curatedEmoji}>
                <item.Icon size={36} color="var(--ember-orange)" strokeWidth={1.25} />
              </div>
              <span className={styles.curatedTag}>{item.tag}</span>
              <h4>{item.name}</h4>
              <div className={styles.curatedBottom}>
                <span className={styles.accent}>{item.price}</span>
                <button className="btn btn-primary" style={{ padding: '6px 14px', fontSize: 13 }}>Add +</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className={styles.ctaBanner}>
        <h2>Ready to dine?</h2>
        <p>Download the Ember app today and get 20% off your first reservation this week.</p>
        <div className={styles.ctaButtons}>
          <Link href="/auth/register" className="btn btn-primary">Get Started Free</Link>
          <Link href="/onboarding/step1" className="btn btn-outline" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.4)' }}>Register Your Restaurant</Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.footerLogo}><span className={styles.logoE}>E</span>mber</div>
        <div className={styles.footerLinks}>
          <div>
            <h5>Company</h5>
            <Link href="#">About Us</Link>
            <Link href="#">Careers</Link>
            <Link href="#">Press</Link>
          </div>
          <div>
            <h5>Support</h5>
            <Link href="#">Help Centre</Link>
            <Link href="#">Live Chat</Link>
            <Link href="#">FAQ</Link>
          </div>
          <div>
            <h5>Subscribe</h5>
            <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>Get weekly curated dining picks.</p>
            <div className={styles.footerInput}>
              <input className="input-field" placeholder="your@email.com" style={{ flex: 1 }} />
              <button className="btn btn-primary" style={{ padding: '10px 16px' }}><ArrowRightIcon size={14} /></button>
            </div>
          </div>
        </div>
        <p className={styles.footerCopy}>© 2026 Ember Systems Inc. All rights reserved.</p>
      </footer>
    </div>
  );
}