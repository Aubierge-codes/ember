'use client';
import { useState } from 'react';
import { menuApi, orderApi } from '@/lib/api';
import styles from './page.module.css';
import {
  UtensilsIcon, CocktailIcon, CakeIcon, StarIcon, FlameIcon,
  PlusIcon, MinusIcon, XIcon, ShoppingBagIcon,
} from '@/components/icons';

const CATEGORIES = ['Featured', 'Appetizers', 'Mains', 'Cocktails', 'Desserts'];

// SVG food illustrations replacing emoji
const FoodPlate = ({ type }: { type: string }) => {
  const plates: Record<string, JSX.Element> = {
    burger: (
      <svg viewBox="0 0 80 60" width="56" height="42" aria-hidden="true">
        <ellipse cx="40" cy="54" rx="28" ry="5" fill="#5c3310" opacity="0.3" />
        <rect x="12" y="40" width="56" height="13" rx="5" fill="#c47a2b" />
        <rect x="16" y="34" width="48" height="8" rx="2" fill="#7bc67e" />
        <rect x="12" y="27" width="56" height="9" rx="2" fill="#e8a838" />
        <rect x="16" y="21" width="48" height="8" rx="2" fill="#d44" />
        <ellipse cx="40" cy="20" rx="28" ry="9" fill="#c47a2b" />
        <ellipse cx="40" cy="14" rx="28" ry="8" fill="#d9844a" />
      </svg>
    ),
    tartare: (
      <svg viewBox="0 0 80 60" width="56" height="42" aria-hidden="true">
        <ellipse cx="40" cy="52" rx="24" ry="7" fill="#1a2a3a" />
        <ellipse cx="40" cy="46" rx="24" ry="8" fill="#2a3f55" />
        <ellipse cx="40" cy="38" rx="20" ry="10" fill="#d4845a" />
        <ellipse cx="40" cy="34" rx="15" ry="8" fill="#e8a878" />
        <circle cx="40" cy="30" r="6" fill="#f5c842" opacity="0.9" />
        <circle cx="40" cy="30" r="4" fill="#f0b830" />
      </svg>
    ),
    cocktail: (
      <svg viewBox="0 0 80 70" width="56" height="50" aria-hidden="true">
        <ellipse cx="40" cy="64" rx="10" ry="3" fill="#2a1a0a" opacity="0.3" />
        <line x1="40" y1="44" x2="40" y2="64" stroke="#c8a96e" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="40" cy="66" rx="12" ry="3" fill="#c8a96e" />
        <path d="M16 16 L64 16 L46 40 L46 44 L34 44 L34 40 Z" fill="rgba(244,99,30,0.7)" />
        <path d="M16 16 L64 16 L46 40 L46 44 L34 44 L34 40 Z" stroke="#F4631E" strokeWidth="1.5" fill="none" />
        <line x1="16" y1="16" x2="64" y2="16" stroke="#F4631E" strokeWidth="2" />
        <circle cx="28" cy="28" r="3" fill="rgba(255,255,255,0.4)" />
        <path d="M50 10 Q55 6 58 10" stroke="#F4631E" strokeWidth="2" fill="none" strokeLinecap="round" />
        <line x1="54" y1="10" x2="54" y2="16" stroke="#F4631E" strokeWidth="2" />
      </svg>
    ),
    pizza: (
      <svg viewBox="0 0 80 70" width="56" height="50" aria-hidden="true">
        <ellipse cx="40" cy="60" rx="30" ry="8" fill="#5c3310" opacity="0.25" />
        <path d="M40 8 L70 58 L10 58 Z" fill="#f0c060" />
        <path d="M40 8 L70 58 L10 58 Z" fill="#e8a838" />
        <ellipse cx="40" cy="58" rx="30" ry="5" fill="#c47a2b" />
        <circle cx="30" cy="40" r="5" fill="#d4534a" />
        <circle cx="48" cy="36" r="4" fill="#d4534a" />
        <circle cx="40" cy="50" r="3" fill="#d4534a" />
        <circle cx="34" cy="28" r="3" fill="#8B5E3C" />
        <circle cx="50" cy="48" r="2.5" fill="#8B5E3C" />
        <path d="M40 8 Q43 20 40 28 Q37 20 40 8 Z" fill="rgba(255,255,255,0.2)" />
      </svg>
    ),
    steak: (
      <svg viewBox="0 0 80 60" width="56" height="42" aria-hidden="true">
        <ellipse cx="40" cy="54" rx="26" ry="5" fill="#3a1a0a" opacity="0.3" />
        <path d="M14 42 Q10 30 20 22 Q30 14 40 16 Q52 14 60 22 Q70 30 66 42 Q60 50 40 52 Q20 50 14 42Z" fill="#8B3A2A" />
        <path d="M18 40 Q14 32 22 24 Q30 18 40 20 Q52 18 58 26 Q64 34 62 40" fill="#C0522A" />
        <path d="M22 38 Q20 32 26 26 Q32 22 40 22 Q50 22 54 28" stroke="#A0401A" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M28 36 Q26 30 30 26" stroke="#804010" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
    mousse: (
      <svg viewBox="0 0 80 70" width="56" height="50" aria-hidden="true">
        <ellipse cx="40" cy="62" rx="20" ry="4" fill="#1a0a0a" opacity="0.3" />
        <path d="M20 62 Q22 44 40 44 Q58 44 60 62 Z" fill="#3a1a2a" />
        <ellipse cx="40" cy="44" rx="20" ry="6" fill="#2d1520" />
        <ellipse cx="40" cy="38" rx="18" ry="14" fill="#4a1f2e" />
        <ellipse cx="40" cy="28" rx="18" ry="14" fill="#6b2d40" />
        <ellipse cx="40" cy="22" rx="15" ry="10" fill="#8B3D52" />
        <path d="M28 18 Q34 12 40 16 Q46 12 52 18" stroke="rgba(255,255,255,0.3)" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>
    ),
  };

  return plates[type] ?? (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
      <UtensilsIcon size={28} color="var(--ember-orange)" strokeWidth={1.5} />
    </div>
  );
};

const MOCK_ITEMS = [
  { id: '1', name: 'Snake Wagyu Burger', desc: 'Double wagyu beef patty, smoked bacon, aged cheddar, and house sauce.', price: 24, category: 'Mains', plate: 'burger', badge: "Chef's Choice" },
  { id: '2', name: 'Wild Raw Tartare', desc: 'Free-range caught raw tartare, fresh-caught raw tuna, avocado crema, ginger-soy.', price: 18.5, category: 'Appetizers', plate: 'tartare', badge: 'Gluten Free' },
  { id: '3', name: 'Smoked Marmalade Negroni', desc: 'Smoked mezcal, fresh citrus, agave nectar, and a house-made chili salt.', price: 16, category: 'Cocktails', plate: 'cocktail', badge: 'Popular' },
  { id: '4', name: 'Truffle Work Pizza', desc: 'Stone-baked dough, buffalo mozzarella, wild forest mushrooms, and truffle oil.', price: 22, category: 'Mains', plate: 'pizza', badge: 'Vegetarian' },
  { id: '5', name: 'Prime Cut Steak', desc: 'Tender grass-fed beef, 12oz braised in a red wine reduction, served with sides.', price: 22, category: 'Mains', plate: 'steak', badge: 'Premium' },
  { id: '6', name: 'Dark Chocolate Mousse', desc: 'Rich 70% dark chocolate fondant with a flowing center, served with vanilla cream.', price: 10, category: 'Desserts', plate: 'mousse', badge: 'House Fave' },
];

interface CartItem { id: string; name: string; price: number; qty: number; plate: string; }

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('Featured');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);

  const filtered = activeCategory === 'Featured' ? MOCK_ITEMS : MOCK_ITEMS.filter((i) => i.category === activeCategory);

  const addToCart = (item: typeof MOCK_ITEMS[0]) => {
    setCart((prev) => {
      const exists = prev.find((c) => c.id === item.id);
      if (exists) return prev.map((c) => c.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { id: item.id, name: item.name, price: item.price, qty: 1, plate: item.plate }];
    });
    setShowCart(true);
  };

  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);

  return (
    <div className={styles.page}>
      <div className={styles.catalog}>
        <h1 className={styles.title}>Ember Digital Catalog</h1>

        {/* CATEGORY TABS */}
        <div className={styles.tabs}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`${styles.tab} ${activeCategory === cat ? styles.tabActive : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* GRID */}
        <div className={styles.grid}>
          {filtered.map((item) => (
            <div key={item.id} className={styles.itemCard}>
              {item.badge && <span className={styles.itemBadge}>{item.badge}</span>}
              <div className={styles.itemImg}>
                <FoodPlate type={item.plate} />
              </div>
              <div className={styles.itemBody}>
                <div className={styles.itemPrice}>${item.price.toFixed(2)}</div>
                <h4 className={styles.itemName}>{item.name}</h4>
                <p className={styles.itemDesc}>{item.desc}</p>
                <div className={styles.itemActions}>
                  <button className="btn btn-outline" style={{ fontSize: 12, padding: '6px 12px' }}>Save</button>
                  <button className="btn btn-outline" style={{ fontSize: 12, padding: '6px 12px' }}>More</button>
                  <button className={styles.addBtn} onClick={() => addToCart(item)}>
                    <PlusIcon size={12} /> Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CART SIDEBAR */}
      {showCart && (
        <div className={styles.cart}>
          <div className={styles.cartHeader}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <ShoppingBagIcon size={16} color="var(--ember-orange)" />
              <h3>My Order</h3>
            </div>
            <button className={styles.clearBtn} onClick={() => { setCart([]); setShowCart(false); }}>
              <XIcon size={14} /> Clear
            </button>
          </div>
          <div className={styles.cartItems}>
            {cart.map((c) => (
              <div key={c.id} className={styles.cartItem}>
                <div className={styles.cartPlate}>
                  <FoodPlate type={c.plate} />
                </div>
                <div className={styles.cartInfo}>
                  <span className={styles.cartName}>{c.name}</span>
                  <span className={styles.cartPrice}>${(c.price * c.qty).toFixed(2)}</span>
                </div>
                <div className={styles.cartQty}>
                  <button onClick={() => setCart((p) => p.map((x) => x.id === c.id ? { ...x, qty: Math.max(1, x.qty - 1) } : x))}>
                    <MinusIcon size={10} />
                  </button>
                  <span>{c.qty}</span>
                  <button onClick={() => setCart((p) => p.map((x) => x.id === c.id ? { ...x, qty: x.qty + 1 } : x))}>
                    <PlusIcon size={10} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.cartFooter}>
            <div className={styles.cartRow}><span>Subtotal</span><span>${total.toFixed(2)}</span></div>
            <div className={styles.cartRow}><span>Tax (8%)</span><span>${(total * 0.08).toFixed(2)}</span></div>
            <div className={`${styles.cartRow} ${styles.cartTotal}`}><span>Total</span><span>${(total * 1.08).toFixed(2)}</span></div>
            <a href="/user/orders" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 12 }}>
              Checkout Now →
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
