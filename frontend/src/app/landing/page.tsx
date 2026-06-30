'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import styles from './page.module.css';
import {
  SunIcon,
  MoonIcon,
  MenuIcon,
  CalendarIcon,
  TrophyIcon,
  ZapIcon,
  FlameIcon,
  StarIcon,
  CocktailIcon,
  UtensilsIcon,
  ArrowRightIcon,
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


// 1. Update MENU_ITEMS to include an image URL and tags array:
const MENU_ITEMS = [
  {
    name: 'Truffle Margherita',
    price: 24,
    category: 'Mains',
    emoji: '🍕',
    badge: 'Italian Classic',
    desc: 'Fresh buffalo mozzarella, black truffle oil, organic basil, and San Marzano tomatoes.',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80',
    tags: ['Vegetarian', "Chef's Choice"],
  },
  {
    name: 'Midnight Ganache',
    price: 16,
    category: 'Desserts',
    emoji: '🍮',
    badge: 'Dessert Lab',
    desc: '70% dark chocolate fondant, salted caramel heart, and Madagascar vanilla bean gelato.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&q=80',
    tags: ['Sweet', 'Gluten Free'],
  },
  {
    name: 'Sunset Negroni',
    price: 18,
    category: 'Cocktails',
    emoji: '🍹',
    badge: 'Signature Sips',
    desc: 'A playful twist on the classic with blood orange, hibiscus infused gin, and botanical bitters.',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&q=80',
    tags: ['Alcoholic', 'Best Seller'],
  },
  {
    name: 'Superfood Harvest',
    price: 21,
    category: 'Appetizers',
    emoji: '🥗',
    badge: 'Green Garden',
    desc: 'Quinoa base, roasted pumpkin, avocado, and toasted sunflower seeds with citrus tahini.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80',
    tags: ['Vegan', 'Healthy'],
  },
  {
    name: 'Snake Wagyu Burger',
    price: 28,
    category: 'Mains',
    emoji: '🍔',
    badge: "Chef's Choice",
    desc: 'Double wagyu beef patty, smoked bacon, aged cheddar, and house aioli.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80',
    tags: ['Popular', 'Premium'],
  },
  {
    name: 'Prime Cut Steak',
    price: 45,
    category: 'Mains',
    emoji: '🥩',
    badge: 'Premium',
    desc: '12oz grass-fed beef, red wine reduction, truffle butter, and seasonal greens.',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80',
    tags: ['Premium', 'Signature'],
  },
];

const VENUES = [
  { name: 'The Golden Cask',      cuisine: 'French Fine Dining',   emoji: '🏛️', price: '$$$',  rating: 4.8, time: '25–35 min',  seats: 12 },
  { name: 'Ember Pizza Co.',      cuisine: 'Wood-fired Pizzas',     emoji: '🍕', price: '$$',   rating: 4.6, time: '20–30 min',  seats: 4  },
  { name: 'Neon Mixology Bar',    cuisine: 'Craft Cocktails',       emoji: '🍸', price: '$$$',  rating: 4.9, time: 'Walk-in',    seats: 8  },
  { name: 'Prime Cut Steakhouse', cuisine: 'Premium Steaks & Grill',emoji: '🥩', price: '$$$$', rating: 4.7, time: 'Reservation',seats: 6  },
];

export default function HomePage() {
  const { theme, toggle } = useTheme();
  const [activeSection, setActiveSection] = useState<'home' | 'menu' | 'reservations'>('home');
  const [menuCat, setMenuCat] = useState('All');
  const [cart, setCart] = useState<{ name: string; price: number; qty: number; emoji: string }[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const addToCart = (item: typeof MENU_ITEMS[0]) => {
    setCart(p => {
      const ex = p.find(c => c.name === item.name);
      if (ex) return p.map(c => c.name === item.name ? { ...c, qty: c.qty + 1 } : c);
      return [...p, { name: item.name, price: item.price, qty: 1, emoji: item.emoji }];
    });
  };

  const filteredMenu = menuCat === 'All' ? MENU_ITEMS : MENU_ITEMS.filter(i => i.category === menuCat);
  const cartTotal = cart.reduce((s, c) => s + c.price * c.qty, 0);

  return (
    <div className={styles.page}>
      {/* ── NAV ── */}
      <nav className={styles.nav}>
        <button className={styles.logo} onClick={() => setActiveSection('home')}>
          <span className={styles.logoE}>E</span>mber
        </button>
        <div className={styles.navLinks}>
          <button className={`${styles.navLink} ${activeSection === 'home' ? styles.navLinkActive : ''}`} onClick={() => setActiveSection('home')}>Home</button>
          <button className={`${styles.navLink} ${activeSection === 'menu' ? styles.navLinkActive : ''}`} onClick={() => setActiveSection('menu')}>Menu</button>
          <button className={`${styles.navLink} ${activeSection === 'reservations' ? styles.navLinkActive : ''}`} onClick={() => setActiveSection('reservations')}>Reservations</button>
          <Link href="/user/bookings" className={styles.navLink}>Bookings</Link>
        </div>
        <div className={styles.navActions}>
          
          <button
        className={styles.themeToggle}
        onClick={toggle}
         title="Toggle theme"
        >
        {theme === 'dark'
         ? <SunIcon size={16} />
        : <MoonIcon size={16} />
         }
            </button>
          
          <Link href="/auth/login" className="btn btn-outline">Log In</Link>
          <Link href="/auth/register" className="btn btn-primary">Get Started</Link>
        </div>
        <button className={styles.hamburger} onClick={() => setMobileMenuOpen(p => !p)}>☰</button>
      </nav>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div className={styles.mobileMenu}>
          {['home', 'menu', 'reservations'].map(s => (
            <button key={s} className={styles.mobileLink} onClick={() => { setActiveSection(s as any); setMobileMenuOpen(false); }}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
          <Link href="/auth/login" className={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>Log In</Link>
          <Link href="/auth/register" className={`${styles.mobileLink} ${styles.mobilePrimary}`} onClick={() => setMobileMenuOpen(false)}>Get Started</Link>
        </div>
      )}

      {/* ══════════ HOME SECTION ══════════ */}
      {activeSection === 'home' && (
        <>
          {/* HERO */}
          <section className={styles.hero}>
            <div className={styles.heroContent}>
              <span className={styles.heroBadge}>PREMIUM DINING EXPERIENCE</span>
              <h1 className={styles.heroTitle}>Taste the<br /><span className={styles.heroAccent}>Extraordinary.</span></h1>
              <p className={styles.heroDesc}>Ember connects you with the most exclusive restaurants in the city. Fine booking, curated menus, and seamless payments.</p>
              <div className={styles.heroCta}>
                <button className="btn btn-primary" onClick={() => setActiveSection('menu')}>Explore Menu →</button>
                <button className="btn btn-outline" onClick={() => setActiveSection('reservations')}>Reserve a Table</button>
              </div>
            </div>
            <div className={styles.heroVisual}>
              {[
                { name: 'Wagyu Beef Burger', price: '$28.00', emoji: '🥩', bg: 'linear-gradient(135deg,#2a1a0e,#4a2c1a)' },
                { name: 'Grilled Wagyu Wings', price: '$19.99', emoji: '🍗', bg: 'linear-gradient(135deg,#1a2a0e,#2c4a1a)' },
              ].map((item, i) => (
                <div key={item.name} className={`${styles.heroCard} ${i === 1 ? styles.heroCard2 : ''}`}>
                  <div className={styles.heroCardImg} style={{ background: item.bg }}>{i === 0
            ? <BurgerIllustration />
             : <WingsIllustration />
            }</div>
                  <div className={styles.heroCardInfo}>
                    <span>{item.name}</span>
                    <span className={styles.heroCardPrice}>{item.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* FEATURES */}
          <section className={styles.features}>
            <h2 className={styles.sectionTitle}>Experience the <span className={styles.accent}>Ember</span> Edge</h2>
            <p className={styles.sectionSub}>Elevate your dining experience with our cutting-edge features designed for the modern foodie.</p>
            <div className={styles.featureGrid}>
              {[
                { icon: 'MenuIcon', title: 'Trending Menus',       desc: 'Real-time trending dishes and drinks taking the city by storm.', action: () => setActiveSection('menu') },
                { icon: 'CalenderIcon', title: 'Instant Reservations', desc: 'Book your favourite restaurants instantly at a single tap.',       action: () => setActiveSection('reservations') },
                { icon: 'TrophyIcon', title: 'Loyalty Perks',        desc: 'Earn points on every order and redeem for exclusive rewards.',     action: () => {} },
                { icon: 'ZapIcon', title: 'Supafast Delivery',    desc: 'Lightning-quick checkout and real-time delivery tracking.',        action: () => {} },
              ].map(f => (
                <div key={f.title} className={styles.featureCard} onClick={f.action} style={{ cursor: 'pointer' }}>
                  <div className={styles.featureIcon}>{f.icon}</div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              ))}
              
            </div>
          </section>

          {/* CURATED */}
<section className={styles.curated}>
  <div className={styles.sectionRow}>
    <div>
      <h2 className={styles.sectionTitle} style={{ marginBottom: 4 }}>Curated Selections</h2>
      <p className={styles.sectionSub} style={{ marginBottom: 0 }}>
        Our chefs and mixologists recommend these fan-favorite highlights from our partner network.
      </p>
    </div>
    <div style={{ display: 'flex', gap: 8 }}>
      <button
        className={styles.carouselBtn}
        onClick={() => {
          const el = document.getElementById('curated-scroll');
          if (el) el.scrollBy({ left: -320, behavior: 'smooth' });
        }}
      >‹</button>
      <button
        className={styles.carouselBtn}
        onClick={() => {
          const el = document.getElementById('curated-scroll');
          if (el) el.scrollBy({ left: 320, behavior: 'smooth' });
        }}
      >›</button>
    </div>
  </div>

  <div id="curated-scroll" className={styles.curatedScroll}>
    {MENU_ITEMS.map(item => (
      <div key={item.name} className={styles.curatedImgCard}>
        <div className={styles.curatedImgWrap}>
          <img src={item.image} alt={item.name} className={styles.curatedImg} />
          {item.badge && <span className={styles.curatedImgBadge}>{item.badge.toUpperCase()}</span>}
        </div>
        <div className={styles.curatedImgBody}>
          <div className={styles.curatedImgTitle}>
            <span className={styles.curatedImgName}>{item.name}</span>
            <span className={styles.curatedImgPrice}>${item.price}</span>
          </div>
          <p className={styles.curatedImgDesc}>{item.desc}</p>
          <div className={styles.curatedImgTags}>
            {item.tags.map(tag => (
              <span key={tag} className={styles.curatedImgTag}>{tag}</span>
            ))}
          </div>
        </div>
      </div>
    ))}
  </div>
</section>

          {/* VENUES PREVIEW */}
          <section className={styles.venuesSection}>
            <div className={styles.sectionRow}>
              <div>
                <h2 className={styles.sectionTitle} style={{ marginBottom: 4 }}>Top Venues</h2>
                <p className={styles.sectionSub} style={{ marginBottom: 0 }}>Reserve at our finest partner restaurants.</p>
              </div>
              <button className="btn btn-outline" style={{ fontSize: 13 }} onClick={() => setActiveSection('reservations')}>See All Venues →</button>
            </div>
            <div className={styles.venueGrid}>
              {VENUES.map(v => (
                <div key={v.name} className={styles.venueCard}>
                  <div className={styles.venueEmoji}>{v.emoji}</div>
                  <div className={styles.venueBody}>
                    <div className={styles.venueTop}>
                      <h4>{v.name}</h4>
                      <span className={styles.rating}>⭐ {v.rating}</span>
                    </div>
                    <p className={styles.venueCuisine}>{v.cuisine}</p>
                    <div className={styles.venueMeta}>
                      <span>{v.time}</span><span>·</span>
                      <span className={styles.accent}>{v.price}</span><span>·</span>
                      <span>{v.seats} seats avail.</span>
                    </div>
                    <button className="btn btn-primary" style={{ fontSize: 12, padding: '7px 14px', marginTop: 10, width: '100%', justifyContent: 'center' }} onClick={() => setActiveSection('reservations')}>
                      Reserve Now
                    </button>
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
              <Link href="/auth/register" className="btn btn-primary" style={{ background: '#fff', color: 'var(--ember-orange)' }}>Get Started Free</Link>
              <Link href="/onboarding/step1" className="btn btn-outline" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.4)' }}>Register Your Restaurant</Link>
            </div>
          </section>

          {/* FOOTER */}
          <footer className={styles.footer}>
            <div className={styles.footerLogo}><span className={styles.logoE}>E</span>mber</div>
            <div className={styles.footerLinks}>
              <div>
                <h5>Company</h5>
                <a href="#">About Us</a><a href="#">Careers</a><a href="#">Press</a>
              </div>
              <div>
                <h5>Support</h5>
                <a href="#">Help Centre</a><a href="#">Live Chat</a><a href="#">FAQ</a>
              </div>
              <div>
                <h5>Subscribe</h5>
                <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 8 }}>Get weekly curated dining picks.</p>
                <div className={styles.footerInput}>
                  <input className="input-field" placeholder="your@email.com" style={{ flex: 1 }} />
                  <button className="btn btn-primary" style={{ padding: '10px 16px' }}>→</button>
                </div>
              </div>
            </div>
            <p className={styles.footerCopy}>© 2026 Ember Systems Inc. All rights reserved.</p>
          </footer>
        </>
      )}

      {/* ══════════ MENU SECTION ══════════ */}
      {activeSection === 'menu' && (
        <section className={styles.publicSection}>
          <div className={styles.publicHeader}>
            <div>
              <h1>Ember Digital Menu</h1>
              <p>Fresh, curated dishes crafted by our partner restaurants</p>
            </div>
            {cart.length > 0 && (
              <Link href="/user/orders" className="btn btn-primary">
                🛒 Checkout ({cart.reduce((s, c) => s + c.qty, 0)}) · ${cartTotal.toFixed(2)}
              </Link>
            )}
          </div>

          {/* CATEGORY FILTER */}
          <div className={styles.menuCats}>
            {['All', 'Appetizers', 'Mains', 'Cocktails', 'Desserts'].map(cat => (
              <button key={cat} className={`${styles.menuCat} ${menuCat === cat ? styles.menuCatActive : ''}`} onClick={() => setMenuCat(cat)}>{cat}</button>
            ))}
          </div>

          {/* ITEMS GRID */}
          <div className={styles.menuGrid}>
            {filteredMenu.map(item => (
              <div key={item.name} className={styles.menuCard}>
                {item.badge && <span className={styles.menuBadge}>{item.badge}</span>}
                <div className={styles.menuEmoji}>{item.emoji}</div>
                <div className={styles.menuCardBody}>
                  <div className={styles.menuPrice}>${item.price.toFixed(2)}</div>
                  <h4>{item.name}</h4>
                  <p>{item.desc}</p>
                  <div className={styles.menuCardActions}>
                    <span className={styles.menuCatTag}>{item.category}</span>
                    <button className="btn btn-primary" style={{ fontSize: 12, padding: '7px 14px' }} onClick={() => addToCart(item)}>
                      {cart.find(c => c.name === item.name) ? `✓ Added (${cart.find(c => c.name === item.name)!.qty})` : '+ Add'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {cart.length > 0 && (
            <div className={styles.floatingCart}>
              <span>🛒 {cart.reduce((s, c) => s + c.qty, 0)} items · <strong>${cartTotal.toFixed(2)}</strong></span>
              <Link href="/auth/login" className="btn btn-primary" style={{ fontSize: 13, padding: '8px 16px' }}>Checkout →</Link>
            </div>
          )}
        </section>
      )}

      {/* ══════════ RESERVATIONS SECTION ══════════ */}
      {activeSection === 'reservations' && (
        <section className={styles.publicSection}>
          <div className={styles.publicHeader}>
            <div>
              <h1>Reserve a Table</h1>
              <p>Secure your seat at Ember's finest partner venues</p>
            </div>
          </div>

          <div className={styles.venueListGrid}>
            {VENUES.map(v => (
              <div key={v.name} className={styles.venueListCard}>
                <div className={styles.venueListLeft}>
                  <div className={styles.venueListEmoji}>{v.emoji}</div>
                  <div>
                    <h3>{v.name}</h3>
                    <p>{v.cuisine}</p>
                    <div className={styles.venueListMeta}>
                      <span>⭐ {v.rating}</span>
                      <span>·</span>
                      <span>{v.price}</span>
                      <span>·</span>
                      <span>🪑 {v.seats} seats available tonight</span>
                    </div>
                  </div>
                </div>
                <div className={styles.venueListRight}>
                  <div className={styles.timeSlots}>
                    {['18:00', '19:00', '19:30', '20:00', '21:00'].map(t => (
                      <Link key={t} href="/user/bookings" className={styles.timeSlot}>{t}</Link>
                    ))}
                  </div>
                  <Link href="/user/bookings" className="btn btn-primary" style={{ fontSize: 13, whiteSpace: 'nowrap' }}>
                    See All Times →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.reserveCta}>
            <h2>Already have an account?</h2>
            <p>Log in to manage your reservations, earn loyalty points and access exclusive member perks.</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 20, flexWrap: 'wrap' }}>
              <Link href="/auth/login" className="btn btn-primary">Log In to Reserve</Link>
              <Link href="/auth/register" className="btn btn-outline">Create Account</Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}